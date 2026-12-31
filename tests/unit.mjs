// Unit tests for campaign data, mission engine, progression and save migration (no browser needed).
// Run: node --test tests/unit.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const C = require("../js/campaign.js");
const { MissionRun, MISSIONS, Progress, validateCampaign, migrateToV2, sanitizeCampaign } = C;
const CITIES = ["warsaw", "rzeszow", "gdansk", "wroclaw", "lodz", "krakow"];
const def = (id) => MISSIONS.find(m => m.id === id);
const clone = o => JSON.parse(JSON.stringify(o));
const newSave = () => migrateToV2({ v: 1, xp: 0, sp: 0, skills: { shot: 0, jump: 0, grind: 0, boost: 0, skin: 0 }, collect: { warsaw: [] } });

test("validator: shipped campaign has no errors", () => assert.deepEqual(validateCampaign({ cities: CITIES }), []));
test("validator: 24 story missions, 4 per chapter, all spotlights, a local challenge per city", () => {
  assert.equal(MISSIONS.filter(m => m.kind === "story").length, 24);
  for (const ch of C.CHAPTERS) assert.equal(MISSIONS.filter(m => m.chapter === ch.id).length, 4);
  for (const c of CITIES) assert.ok(MISSIONS.some(m => m.kind === "local" && m.city === c), c);
});
test("validator: catches duplicate ids, bad links, cycles, impossible objectives", () => {
  const saved = MISSIONS.splice(0);
  try {
    const a = clone(saved[0]), b = clone(saved[1]);
    MISSIONS.push(a, { ...clone(a) });                                       // duplicate
    let e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("duplicate id")));
    MISSIONS.splice(0); b.requires = ["NOPE"]; MISSIONS.push(a, b);
    e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("requires unknown")));
    MISSIONS.splice(0); const x = clone(a), y = clone(b); x.requires = [y.id]; y.requires = [x.id]; x.next = [y.id]; y.next = [x.id]; MISSIONS.push(x, y);
    e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("unreachable")));
    MISSIONS.splice(0); const z = clone(a); z.objectives = [{ type: "place", max: 2 }]; MISSIONS.push(z);
    e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("impossible")));
    MISSIONS.splice(0); const w = clone(a); w.objectives = [{ type: "gates", n: 9 }]; MISSIONS.push(w);
    e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("needs 9 gates")));
    MISSIONS.splice(0); const v = clone(a); v.objectives = [{ type: "warp", n: 1 }]; MISSIONS.push(v);
    e = validateCampaign({ cities: CITIES }); assert.ok(e.some(x => x.includes("unknown objective")));
  } finally { MISSIONS.splice(0, MISSIONS.length, ...saved); }
});

test("engine: complete all objectives", () => {
  const r = new MissionRun(def("C1-01"));
  for (let i = 0; i < 3; i++) { r.event({ type: "gate", idx: i, hit: true }); r.event({ type: "jump" }); r.event({ type: "land", clean: true }); }
  r.event({ type: "finish", place: 1, score: 500, time: 40 });
  assert.equal(r.state, "complete"); assert.equal(r.medal(), 2);   // no crashes = silver; gold also needs 2 tricks
});
test("engine: partial completion fails at the finish with a reason", () => {
  const r = new MissionRun(def("C1-01"));
  r.event({ type: "gate", idx: 0, hit: true }); r.event({ type: "land", clean: true });
  r.event({ type: "finish", place: 1, score: 0, time: 40 });
  assert.equal(r.state, "failed"); assert.match(r.reason, /Checkpoints 1\/3/);
});
test("engine: out-of-order and repeated checkpoints", () => {
  const r = new MissionRun(def("C4-01"));
  r.event({ type: "gate", idx: 0, hit: true }); r.event({ type: "gate", idx: 0, hit: true });  // repeat ignored
  r.event({ type: "gate", idx: 2, hit: true });                                               // skipped #2
  assert.equal(r.stats.gatesHit, 2); assert.equal(r.stats.gatesMissed, 1);
  const strict = new MissionRun({ ...def("C4-01"), objectives: [{ type: "gates", n: 6, strict: true }, { type: "finish" }] });
  strict.event({ type: "gate", idx: 1, hit: true }); assert.equal(strict.state, "failed"); assert.match(strict.reason, /Missed checkpoint 1/);
});
test("engine: crash limit fails immediately", () => {
  const r = new MissionRun(def("C1-04"));
  for (let i = 0; i < 3; i++) r.event({ type: "crash" }); assert.equal(r.state, "running");
  r.event({ type: "crash" }); assert.equal(r.state, "failed"); assert.match(r.reason, /Too many crashes/);
});
test("engine: time limit fails when the clock passes it", () => {
  const r = new MissionRun(def("C2-02"));
  r.tick(1 / 60, { time: 61.9, score: 0 }); assert.equal(r.state, "running");
  r.tick(1 / 60, { time: 62.2, score: 0 }); assert.equal(r.state, "failed"); assert.equal(r.reason, "Out of time");
});
test("engine: score, combo and medals", () => {
  const r = new MissionRun(def("C1-04"));
  r.event({ type: "bank", gained: 900 }); r.event({ type: "finish", place: 1, score: 9000, time: 50 });
  assert.equal(r.state, "complete"); assert.equal(r.medal(), 2);
  const g = new MissionRun(def("C1-04")); g.event({ type: "finish", place: 1, score: 15000, time: 50 }); assert.equal(g.medal(), 3);
});
test("engine: stages gate their own objectives", () => {
  const r = new MissionRun(def("C6-02"));
  r.event({ type: "land", clean: true }); r.event({ type: "land", clean: true });
  r.event({ type: "stageEnd", idx: 0 }); assert.equal(r.state, "failed"); assert.match(r.reason, /Stary: precision/);
  const ok = new MissionRun(def("C6-02"));
  for (let i = 0; i < 3; i++) ok.event({ type: "land", clean: true }); ok.event({ type: "stageEnd", idx: 0 }); assert.equal(ok.stage, 1);
  ok.event({ type: "land", clean: true }); assert.equal(ok.stageStats[1].landings, 1); assert.equal(ok.stageStats[0].landings, 3);
  ok.tick(2.1, { time: 30, score: 0, grinding: true }); ok.event({ type: "stageEnd", idx: 1 }); assert.equal(ok.stage, 2);
  for (const n of ["Kickflip", "Heelflip", "Indy", "Manual"]) ok.event({ type: "trick", name: n }); ok.event({ type: "stageEnd", idx: 2 }); assert.equal(ok.stage, 3);
  for (let i = 0; i < 3; i++) ok.event({ type: "collect", kind: "marker" });
  ok.event({ type: "finish", place: 1, score: 1, time: 99 }); assert.equal(ok.state, "complete");
});
test("engine: events after the end are ignored", () => {
  const r = new MissionRun(def("C1-04")); r.event({ type: "finish", place: 1, score: 5000, time: 50 });
  r.event({ type: "crash" }); r.event({ type: "crash" }); r.event({ type: "crash" }); r.event({ type: "crash" });
  assert.equal(r.state, "complete");
});

const win = (id, score = 99999) => { const r = new MissionRun(def(id)); r.state = "complete"; r.stats.score = score; r.stats.finished = true; r.stats.place = 1; return r.summary(); };
test("progression: reward exactly once; replays give capped XP; medals upgrade once", () => {
  const S = newSave(); const d = def("C1-01");
  const s1 = { success: true, medal: 1, stats: { score: 100 } };
  const a = Progress.apply(S, d, s1, "stary"); assert.equal(a.firstClear, true); assert.equal(S.campaign.rep, 10); assert.equal(S.sp, 1);
  const b = Progress.apply(S, d, s1, "stary"); assert.equal(b.firstClear, false); assert.equal(S.campaign.rep, 10); assert.equal(S.sp, 1); assert.equal(b.xp, 60);
  const c = Progress.apply(S, d, { ...s1, medal: 3 }, "stary"); assert.equal(c.newMedal, 3); assert.equal(S.campaign.rep, 20); assert.equal(S.sp, 2);
  const e = Progress.apply(S, d, { ...s1, medal: 3 }, "stary"); assert.equal(e.newMedal, 0); assert.equal(S.campaign.rep, 20); assert.equal(S.sp, 2);
  assert.equal(S.campaign.done["C1-01"].medal, 3); assert.equal(S.campaign.done["C1-01"].plays, 4);
});
test("progression: failure gives a little practice XP and no unlocks", () => {
  const S = newSave(); const f = Progress.apply(S, def("C1-01"), { success: false, medal: 0, stats: {} }, "kuba");
  assert.equal(f.xp, 20); assert.equal(S.campaign.rep, 0); assert.equal(Progress.unlocked(S, "C1-02"), false);
});
test("progression: unlock graph follows completion, not medals", () => {
  const S = newSave();
  assert.equal(Progress.unlocked(S, "C1-01"), true); assert.equal(Progress.unlocked(S, "C1-02"), false);
  Progress.apply(S, def("C1-01"), { success: true, medal: 1, stats: {} }); assert.equal(Progress.unlocked(S, "C1-02"), true);
  for (const id of ["C1-02", "C1-03", "C1-04"]) Progress.apply(S, def(id), { success: true, medal: 1, stats: {} });
  assert.equal(Progress.chapterOpen(S, "C2"), true); assert.equal(Progress.unlocked(S, "L-RZE"), true); assert.equal(Progress.next(S).id, "C2-01");
});
test("progression: every mission reachable by clearing story in order", () => {
  const S = newSave(); let guard = 0;
  while (Progress.next(S) && guard++ < 50) Progress.apply(S, Progress.next(S), { success: true, medal: 1, stats: {} });
  assert.equal(Progress.finished(S), true);
  for (const m of MISSIONS) assert.equal(Progress.unlocked(S, m.id), true, m.id);
});
test("progression: mastery levels", () => {
  assert.equal(Progress.masteryLv(0), 1); assert.equal(Progress.masteryLv(499), 2); assert.equal(Progress.masteryLv(500), 3); assert.equal(Progress.masteryLv(99999), 5);
});

test("save: v1 fixture migrates without losing progress", () => {
  const v1 = JSON.parse(readFileSync(new URL("./fixtures/save-v1.json", import.meta.url)));
  const before = clone(v1), s = migrateToV2(v1);
  assert.equal(s.v, 2); assert.equal(s.xp, before.xp); assert.equal(s.sp, before.sp); assert.deepEqual(s.stars, before.stars);
  assert.deepEqual(s.collect.warsaw, before.collect.warsaw); assert.equal(s.skills.grind, before.skills.grind); assert.equal(s.skills.land, 0);
  assert.deepEqual(s.collect.lodz, []); assert.equal(s.campaign.rep, 0); assert.equal(s.mastery.ola, 0);
  assert.equal(migrateToV2(s), s);   // idempotent
});
test("save: corrupted campaign fields are repaired", () => {
  const s = newSave(); s.campaign.done = { "C1-01": { medal: 9, plays: "x" }, "ZZ-99": { medal: 1 } }; s.campaign.rep = "lots"; s.mastery = null;
  sanitizeCampaign(s);
  assert.equal(s.campaign.done["C1-01"].medal, 3); assert.equal(s.campaign.done["ZZ-99"], undefined); assert.equal(s.campaign.rep, 0); assert.equal(s.mastery.kuba, 0);
  const t = { campaign: "broken" }; sanitizeCampaign(t); assert.equal(typeof t.campaign.done, "object");
});
test("save: rejects non-objects", () => { assert.throws(() => migrateToV2(null)); assert.throws(() => migrateToV2("x")); });

/* ---------- World Tour track data (js/tracks.js) ---------- */
const WT = require("../js/tracks.js");
test("world tour: eight tracks, data validator clean", () => {
  assert.equal(WT.ORDER.length, 8); assert.deepEqual(WT.validateTracks(), []);
  const want = { neon: "Warsaw Neon Rush", royal: "Kraków Royal Run", baltic: "Gdańsk Baltic Blast", river: "Wrocław River Riot", brooklyn: "Brooklyn Block Party", atlanta: "Atlanta Street Legends", lagos: "Lagos Electric", joburg: "Johannesburg Gold Rush" };
  for (const [k, n] of Object.entries(want)) assert.equal(WT.TRACKS[k].name, n);
});
test("world tour: every track has its signature set pieces", () => {
  const has = (k, type) => WT.TRACKS[k].sections.some(s => s.type === type);
  assert.ok(has("neon", "crossing") && has("neon", "deck") && has("neon", "tunnel") && has("neon", "construction") && has("neon", "jump"));
  assert.ok(has("royal", "island")); assert.ok(WT.TRACKS.baltic.sections.some(s => s.type === "deck" && s.osc)); assert.ok(WT.TRACKS.river.sections.some(s => s.kind === "footbridge"));
  assert.ok(has("brooklyn", "rhythm") && WT.TRACKS.brooklyn.sections.some(s => s.kind === "elevated")); assert.ok(has("atlanta", "trickzone"));
  assert.ok(has("lagos", "movers")); assert.ok(has("joburg", "descent"));
});
test("world tour: stretched road covers race plus run-off", () => {
  for (const k of WT.ORDER) { const t = WT.TRACKS[k]; const n = 70 + WT.roadFor(t).reduce((a, r) => a + r[0] + r[1] + r[2], 0); assert.ok(n >= t.len + 250 && n <= t.len + 270, `${k}: ${n}`); }
});
test("world tour: unlock chain and medals", () => {
  const save = { world: {} };
  assert.ok(WT.unlocked(save, "neon")); assert.ok(!WT.unlocked(save, "royal"));
  save.world.neon = { medal: 1 }; assert.ok(WT.unlocked(save, "royal")); assert.ok(!WT.unlocked(save, "baltic"));
  assert.deepEqual([1, 2, 3, 4].map(WT.medalFor), [3, 2, 1, 0]);
});
test("world tour: validator catches unfair data", () => {
  const t = WT.TRACKS.neon, keep = JSON.stringify(t.sections);
  t.sections.push({ type: "crossing", at: 335, kind: "tram", period: 2, dur: 1.9 });
  t.sections.push({ type: "deck", at: 2000, len: 100, lane: 1, h: 700, gaps: [[50, 3]] });
  const errs = WT.validateTracks(); t.sections = JSON.parse(keep);
  assert.ok(errs.some(e => /under 2 s/.test(e))); assert.ok(errs.some(e => /gap/.test(e))); assert.ok(errs.some(e => /overlaps/.test(e)));
  assert.deepEqual(WT.validateTracks(), []);
});
