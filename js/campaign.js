/* =====================================================================
   JAZDA! STREET SIGNALS (Uliczne Sygnały): campaign data and rules.
   Pure data and logic, no DOM and no rendering, so it runs in the game
   and in Node unit tests (tests/unit.mjs) alike.
     CHAPTERS, MISSIONS  structured mission data (stable IDs)
     MissionRun          objective tracker fed by game events
     validateCampaign    data checks: IDs, links, graph, thresholds, rewards
     Progress            unlocks, medals, idempotent rewards, mastery
     migrateToV2         save upgrade from the v1 (pre-campaign) format
   ===================================================================== */
(function (root) {
"use strict";

/* ---------- speakers: the crew plus original local characters ---------- */
const SPEAKERS = {
  stary:  { name: "Stary",  crew: true },
  stara:  { name: "Stara",  crew: true },
  kuba:   { name: "Kuba",   crew: true },
  ola:    { name: "Ola",    crew: true },
  krysia: { name: "Pani Krysia", role: "Runs the Praga community centre", skin: "#e8bfa0", hair: "#c8c8cc", top: "#7a3a4a", acc: "#ffc445", shape: "bun" },
  bartek: { name: "Bartek", role: "Brickyard crew, Łódź", skin: "#d8a07a", hair: "#3a2418", top: "#a8443a", acc: "#e9dec6", shape: "cap" },
  zosia:  { name: "Zosia", role: "Clocktower crew, Kraków", skin: "#f0c9a4", hair: "#7a3a1a", top: "#3f7a4a", acc: "#ffc445", shape: "bob" },
  igor:   { name: "Igor", role: "Bridge crew, Wrocław", skin: "#c88a64", hair: "#1a1a22", top: "#549dab", acc: "#e83a43", shape: "short" },
  hania:  { name: "Hania", role: "Harbour crew, Gdańsk", skin: "#e8b48a", hair: "#e8d8b0", top: "#2f5878", acc: "#ffc445", shape: "long" },
  mc:     { name: "Festival MC", role: "Street Signals Festival", skin: "#d9a57c", hair: "#2a2a2a", top: "#181922", acc: "#e83a43", shape: "cap" }
};

/* ---------- chapters ---------- */
const CHAPTERS = [
  { id: "C1", n: 1, title: "First Push", pl: "Pierwsze odepchnięcie", city: "warsaw", theme: "Basic flow, jumping, reading the road, the crew reunites", climax: "Crew race and the first score run" },
  { id: "C2", n: 2, title: "Rhythm of the Rails", pl: "Rytm szyn", city: "lodz", theme: "Combo timing, manuals and rails, route markers", climax: "Technical showcase on the factory floor" },
  { id: "C3", n: 3, title: "Old Streets, New Lines", pl: "Stare ulice, nowe linie", city: "krakow", theme: "Precise landings, two-part routes, varied tricks", climax: "The Clocktower Cup" },
  { id: "C4", n: 4, title: "Cross the Current", pl: "Pod prąd", city: "wroclaw", theme: "Checkpoint links, boost management, rivals", climax: "Crew Crossing relay" },
  { id: "C5", n: 5, title: "On the Baltic", pl: "Nad Bałtykiem", city: "gdansk", theme: "Weather, recovery, exploration", climax: "Baltic Jam at sunset" },
  { id: "C6", n: 6, title: "The Final Signal", pl: "Ostatni sygnał", city: "warsaw", theme: "Every system, four skaters, one festival", climax: "Street Signals Festival" }
];

/* ---------- missions ----------
   track: mode race|score, len (segments, ~22 per second on Easy), duration (score runs, s), rivals, diff,
          tod/weather (fixed, or null = player setting), w (obstacle weights), gates {n, full}, posters {n, kind}, finds {n}, stages [fractions]
   objectives: [{type, n|min|max|sec, kind, stage}] — see OBJ below
   medals: silver/gold extra criteria (bronze = mission complete). Story unlocks need completion only, never medals. */
const L = (sp, en) => [sp, en];
const MISSIONS = [
  /* ===== Chapter 1: Warsaw ===== */
  { id: "C1-01", chapter: "C1", kind: "story", city: "warsaw", title: "Back on the Board", pl: "Znowu na desce", speaker: "stary", spotlight: "stary",
    briefing: "Ride through three checkpoint arches and land three clean jumps.",
    hook: "Stary finds his uncle's old route notes and calls the crew back together.",
    requires: [], next: ["C1-02"],
    track: { mode: "race", len: 950, rivals: 0, diff: "easy", tod: "day", weather: "clear", w: { tall2: 0, lowAll: 0, ped: 0, tall1: 1.2 }, gates: { n: 3, full: true } },
    objectives: [{ type: "gates", n: 3 }, { type: "landings", n: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }, { type: "tricks", n: 2 }] },
    hints: ["Jump with Space or ↑ (swipe up on touch). Land with your wheels down.", "← → change lanes. The arches span the whole street: just keep rolling."],
    story: { pre: [L("stary", "Found it in Uncle Rysiek's flat: a box of route notes, tapes and poster sketches from the nineties."), L("ola", "So you dragged us to Praga at nine in the morning for a cardboard box."), L("stary", "For an idea. Warm up first. Three arches, three clean landings. Let's see who still remembers how.")],
             post: [L("kuba", "Still got it! Mostly."), L("stary", "Good. Now the real question: what were these notes for?")] } },
  { id: "C1-02", chapter: "C1", kind: "story", city: "warsaw", title: "Find Your Line", pl: "Znajdź swoją linię", speaker: "stara", spotlight: null,
    briefing: "Collect at least 6 of the 8 route markers painted across the lanes, then finish.",
    hook: "The notes mark a line through the city. Stara wants to see if it still works.",
    requires: ["C1-01"], next: ["C1-03"],
    track: { mode: "race", len: 1250, rivals: 0, diff: "easy", tod: null, weather: null, w: { tall2: 0.2 }, posters: { n: 8, kind: "marker" } },
    objectives: [{ type: "collect", kind: "marker", n: 6 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "marker", n: 7 }], gold: [{ type: "collect", kind: "marker", n: 8 }, { type: "crashes", max: 0 }] },
    hints: ["Markers switch lanes. Look ahead and move early."],
    story: { pre: [L("stara", "Every page has arrows: a kiosk, a tram stop, a bench. It's a line, drawn for skating."), L("kuba", "A treasure map! For people with no treasure."), L("stara", "Follow the red markers. If the line flows, we'll know Rysiek was onto something.")],
             post: [L("stara", "It flows. Every marker sits exactly where you'd want to push."), L("ola", "Fine. That was a good line.")] } },
  { id: "C1-03", chapter: "C1", kind: "story", city: "warsaw", title: "Crown of the Block", pl: "Korona osiedla", speaker: "kuba", spotlight: "stary",
    briefing: "Friendly crew race: finish in the top two.",
    hook: "Kuba calls Stary the king of the block. Stary has to decide if he wants the crown.",
    requires: ["C1-02"], next: ["C1-04"],
    track: { mode: "race", len: 1700, rivals: 3, diff: "easy", tod: "sunset", weather: "clear" },
    objectives: [{ type: "place", max: 2 }],
    medals: { silver: [{ type: "place", max: 1 }], gold: [{ type: "place", max: 1 }, { type: "crashes", max: 1 }] },
    hints: ["Boost (Shift) when the meter is full. Tricks and stars refill it."],
    story: { pre: [L("kuba", "Race to the Palace! Winner leads the crew. Loser buys zapiekanki."), L("stary", "Nobody 'leads'. We skate together."), L("ola", "Says the guy who always skates in front.")],
             post: [L("stary", "Okay. Maybe the crew needs someone to plan. That doesn't have to be me every time."), L("kuba", "Is that a yes to zapiekanki?")] } },
  { id: "C1-04", chapter: "C1", kind: "story", city: "warsaw", title: "First Signal", pl: "Pierwszy sygnał", speaker: "krysia", spotlight: null,
    briefing: "A 50-second score run: score 4,000 points with no more than 3 crashes.",
    hook: "Pani Krysia offers the community centre courtyard for a showcase, if the crew can prove it's worth it.",
    requires: ["C1-03"], next: ["C2-01", "L-WAR", "L-RZE"],
    track: { mode: "score", duration: 50, rivals: 0, diff: "easy", tod: null, weather: null },
    objectives: [{ type: "score", min: 4000 }, { type: "crashes", max: 3 }],
    medals: { silver: [{ type: "score", min: 8000 }], gold: [{ type: "score", min: 14000 }] },
    hints: ["Chain tricks without crashing: the multiplier only banks when you land clean.", "K flips, L grabs, ↓ manuals between jumps."],
    story: { pre: [L("krysia", "Your uncle ran a skate day in this courtyard every summer. Posters, music, kids from every block."), L("krysia", "Show me fifty seconds that would make people stop and watch, and the courtyard is yours."), L("stara", "We could do more than a courtyard. Rysiek's notes have lines in five cities.")],
             post: [L("krysia", "People stopped. Even the pigeons stopped."), L("stary", "Then here's the plan: a showcase in every city on the map, and a festival back home. Street Signals."), L("ola", "First stop: Łódź. Kuba's cousin also says Rzeszów has a hill worth bombing, if anyone wants a side trip.")] } },

  /* ===== Chapter 2: Łódź ===== */
  { id: "C2-01", chapter: "C2", kind: "story", city: "lodz", title: "Brick City Beat", pl: "Rytm ceglanego miasta", speaker: "bartek", spotlight: null,
    briefing: "Arrive at 4 of the 5 arches with a combo still running.",
    hook: "Bartek's Brickyard crew judges riders by rhythm: never stop the beat.",
    requires: ["C1-04"], next: ["C2-02"],
    track: { mode: "race", len: 1350, rivals: 0, diff: "easy", tod: "day", weather: "clear", w: { rail: 3.4, tall2: 0.4 }, gates: { n: 5, full: true } },
    objectives: [{ type: "comboGates", n: 4 }, { type: "finish" }],
    medals: { silver: [{ type: "comboGates", n: 5 }], gold: [{ type: "comboGates", n: 5 }, { type: "combo", min: 1500 }] },
    hints: ["Hold ↓ for a manual: it keeps a combo alive on flat ground.", "Your combo shows under the score. Reach each arch while it's still lit."],
    story: { pre: [L("bartek", "Warsaw, huh? Here we skate to the factory beat. Boom, roll, boom, roll."), L("bartek", "Hit the arches with your combo still going. Drop the beat and you're just commuting."), L("kuba", "I was born mid-combo.")],
             post: [L("bartek", "Not bad for tourists. Come back tomorrow, the walls are getting new posters.")] } },
  { id: "C2-02", chapter: "C2", kind: "story", city: "lodz", title: "Poster Run", pl: "Plakatowy rajd", speaker: "stara", spotlight: "stara",
    briefing: "Collect 6 of the 8 event posters before the 62-second clock runs out.",
    hook: "Stara designs the showcase poster and wants it on every legal wall in Łódź.",
    requires: ["C2-01"], next: ["C2-03", "L-LOD"],
    track: { mode: "race", len: 1200, rivals: 0, diff: "easy", tod: null, weather: null, posters: { n: 8, kind: "poster" } },
    objectives: [{ type: "collect", kind: "poster", n: 6 }, { type: "time", max: 62 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "poster", n: 7 }], gold: [{ type: "collect", kind: "poster", n: 8 }, { type: "time", max: 58 }] },
    hints: ["The posters go up on the community boards. Grab each one as you pass its lane."],
    story: { pre: [L("stara", "I redrew the poster six times. The lettering still isn't perfect."), L("bartek", "Perfect is boring. Get them on the boards before the market opens."), L("stara", "Sixty-two seconds. Fine. Imperfect and on time.")],
             post: [L("stara", "They look better on brick than on my screen. Crooked lines and all."), L("ola", "That's the first time you've called something finished.")] } },
  { id: "C2-03", chapter: "C2", kind: "story", city: "lodz", title: "Roll the Rails", pl: "Po szynach", speaker: "stara", spotlight: "stara",
    briefing: "Grind for 3.5 seconds and manual for 3 seconds in total, then finish.",
    hook: "Stara turns the crew's signal into a line you can ride: rails and manual pads.",
    requires: ["C2-02"], next: ["C2-04"],
    track: { mode: "race", len: 1500, rivals: 0, diff: "easy", tod: "sunset", weather: "clear", w: { rail: 2, tall2: 0.3, lowAll: 0.2 }, rails: { n: 7 } },
    objectives: [{ type: "grind", sec: 3.5 }, { type: "manual", sec: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "grind", sec: 5.5 }], gold: [{ type: "grind", sec: 7.5 }, { type: "manual", sec: 5 }] },
    hints: ["Jump just before a rail and land on it to grind. ← → keep your balance.", "Hold ↓ on flat ground to manual."],
    story: { pre: [L("stara", "A signal should be something you can do, not just look at. Rail, manual, rail."), L("kuba", "So the crew logo is... a trick?"), L("stara", "The crew logo is a line. Ride it.")],
             post: [L("bartek", "That's a real signal. Every kid here will be copying it by Friday.")] } },
  { id: "C2-04", chapter: "C2", kind: "story", city: "lodz", title: "Factory Floor Final", pl: "Finał na hali", speaker: "bartek", spotlight: null,
    briefing: "Pass through 4 of the 5 lane arches and finish with 6,000 points.",
    hook: "The Brickyard crew's showcase: technical lines through the converted factory district.",
    requires: ["C2-03"], next: ["C3-01"],
    track: { mode: "race", len: 1650, rivals: 0, diff: "easy", tod: "night", weather: "clear", w: { rail: 3 }, gates: { n: 5, full: false } },
    objectives: [{ type: "gates", n: 4 }, { type: "score", min: 6000 }, { type: "finish" }],
    medals: { silver: [{ type: "score", min: 10000 }], gold: [{ type: "score", min: 16000 }, { type: "gates", n: 5 }] },
    hints: ["These arches cover one lane only: steer into the glowing one."],
    story: { pre: [L("bartek", "Final run of the night. The whole yard is watching."), L("stary", "Lane arches, tight lines. Pick your lane early, Kuba."), L("kuba", "Early is my middle name. My first name is Late.")],
             post: [L("bartek", "Brickyard's in. We'll bring a van of kids to your festival."), L("stary", "Next stop, Kraków. Rysiek's notes say: 'old stones, slow down, look up.'")] } },

  /* ===== Chapter 3: Kraków ===== */
  { id: "C3-01", chapter: "C3", kind: "story", city: "krakow", title: "Stone and Speed", pl: "Kamień i prędkość", speaker: "zosia", spotlight: "kuba",
    briefing: "Land 4 kicker ramps cleanly, with no more than 3 crashes.",
    hook: "Kuba wants big air. The old cobbles want precision.",
    requires: ["C2-04"], next: ["C3-02"],
    track: { mode: "race", len: 1400, rivals: 0, diff: "easy", tod: "day", weather: "clear", w: { ramp: 1.5, rail: 1.2 }, ramps: { n: 7 } },
    objectives: [{ type: "kickers", n: 4 }, { type: "crashes", max: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "kickers", n: 6 }], gold: [{ type: "kickers", n: 6 }, { type: "crashes", max: 0 }] },
    hints: ["Kickers launch you high. Finish any flip before you land, or skip the trick."],
    story: { pre: [L("zosia", "You're the Warsaw crew? These ramps have been here since before you were born. Respect them."), L("kuba", "I respect them so much I'm going to fly over them."), L("zosia", "Land them clean first. Four of them. Then fly.")],
             post: [L("kuba", "Turns out clean is harder than big."), L("zosia", "Turns out you can learn. Good.")] } },
  { id: "C3-02", chapter: "C3", kind: "story", city: "krakow", title: "The Long Way", pl: "Dłuższą drogą", speaker: "zosia", spotlight: null,
    briefing: "Two sections: collect 3 old-town markers, then land 2 kickers by the river.",
    hook: "Zosia shows the crew the long way round: two neighbourhoods, two kinds of street.",
    requires: ["C3-01"], next: ["C3-03", "L-KRA"],
    track: { mode: "race", len: 1700, rivals: 0, diff: "easy", tod: null, weather: null, posters: { n: 4, kind: "marker", to: 0.45 }, ramps: { n: 3, from: 0.58, to: 0.92 }, finds: { n: 2, from: 0.62, to: 0.86 }, stages: [0.5] },
    stages: [{ title: "Old Town" }, { title: "Riverside" }],
    objectives: [{ type: "collect", kind: "marker", n: 3, stage: 0 }, { type: "kickers", n: 2, stage: 1 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "find", n: 1 }], gold: [{ type: "collect", kind: "find", n: 2 }] },
    hints: ["The banner arch marks the end of the Old Town section.", "Gold finds hang high above some kickers. Optional, but worth a look."],
    story: { pre: [L("zosia", "Tourists take the short way. Skaters take the long way."), L("ola", "Is the long way faster?"), L("zosia", "No. It's better.")],
             post: [L("ola", "Okay, it was better."), L("zosia", "Two sections, two moods. Your uncle wrote that in the margin, by the way. I've seen his notes before.")] } },
  { id: "C3-03", chapter: "C3", kind: "story", city: "krakow", title: "No Broken Combos", pl: "Bez przerwanych kombinacji", speaker: "kuba", spotlight: "kuba",
    briefing: "Land 5 different tricks and bank a 1,200-point combo, with no more than 2 crashes.",
    hook: "Kuba keeps throwing the same flip. Consistency means variety under control.",
    requires: ["C3-02"], next: ["C3-04"],
    track: { mode: "race", len: 1600, rivals: 0, diff: "easy", tod: "sunset", weather: "clear", w: { ramp: 2.5, rail: 2.5 } },
    objectives: [{ type: "variety", n: 5 }, { type: "combo", min: 1200 }, { type: "crashes", max: 2 }, { type: "finish" }],
    medals: { silver: [{ type: "variety", n: 7 }], gold: [{ type: "variety", n: 9 }] },
    hints: ["Flip + ← or → for heelflip and shove-it, flip + ↑ for a tre flip. Hold L to grab.", "Manuals, grinds and Late Catches count as tricks too."],
    story: { pre: [L("zosia", "Kuba, you've done the same kickflip forty times today."), L("kuba", "It's a really good kickflip."), L("stary", "Mix it up. Five different tricks, no sloppy bails. Show her you're not a one-trick pony.")],
             post: [L("kuba", "Five different tricks and I didn't eat cobblestone once. Well, twice."), L("stary", "That was consistent. I'm proud of you. Don't make it weird.")] } },
  { id: "C3-04", chapter: "C3", kind: "story", city: "krakow", title: "Clocktower Cup", pl: "Puchar Wieży", speaker: "zosia", spotlight: null,
    briefing: "Race the crew to the clocktower and finish in the top two.",
    hook: "The Clocktower Cup: Kraków's oldest street race, and the crew's ticket into the local network.",
    requires: ["C3-03"], next: ["C4-01"],
    track: { mode: "race", len: 1850, rivals: 3, diff: "easy", tod: "sunset", weather: null },
    objectives: [{ type: "place", max: 2 }],
    medals: { silver: [{ type: "place", max: 1 }], gold: [{ type: "place", max: 1 }, { type: "time", max: 96 }] },
    hints: ["Gold medal: beat Zosia's record of 1:36."],
    story: { pre: [L("zosia", "Win the Cup and every crew in Kraków will hear about Street Signals."), L("zosia", "My record to the tower is 1:36. Nobody from Warsaw has beaten it."), L("ola", "Nobody from Warsaw has tried.")],
             post: [L("zosia", "Okay, Warsaw. The Clocktower crew is coming to your festival."), L("stary", "Wrocław next. Rysiek's notes only say 'bridges, so many bridges.'")] } },

  /* ===== Chapter 4: Wrocław ===== */
  { id: "C4-01", chapter: "C4", kind: "story", city: "wroclaw", title: "Over the Water", pl: "Nad wodą", speaker: "igor", spotlight: null,
    briefing: "Hit 5 of the 6 lane arches across the bridges, in order.",
    hook: "Igor's Bridge crew links the islands with checkpoint arches. Miss one and the chain breaks.",
    requires: ["C3-04"], next: ["C4-02", "L-WRO"],
    track: { mode: "race", len: 1600, rivals: 0, diff: "hard", tod: "day", weather: "clear", gates: { n: 6, full: false } },
    objectives: [{ type: "gates", n: 5 }, { type: "finish" }],
    medals: { silver: [{ type: "gates", n: 6 }], gold: [{ type: "gates", n: 6 }, { type: "crashes", max: 0 }] },
    hints: ["Each arch covers one lane. Read the next one early."],
    story: { pre: [L("igor", "Twelve islands, more than a hundred bridges. We link them with arches. Hit them in order."), L("stara", "A linked route. That's what the festival map needs."), L("igor", "Then link it.")],
             post: [L("igor", "Clean chain. You read the water well.")] } },
  { id: "C4-02", chapter: "C4", kind: "story", city: "wroclaw", title: "Battery of Boost", pl: "Bateria doładowania", speaker: "igor", spotlight: null,
    briefing: "Reach the finish within 72 seconds, using boost at least 3 times.",
    hook: "Boost is a battery, not a button. Igor wants to see the crew manage it.",
    requires: ["C4-01"], next: ["C4-03"],
    track: { mode: "race", len: 1600, rivals: 0, diff: "hard", tod: "sunset", weather: "clear", w: { pads: 2.4, stars: 2.6 } },
    objectives: [{ type: "boosts", n: 3 }, { type: "time", max: 72 }, { type: "finish" }],
    medals: { silver: [{ type: "time", max: 69 }], gold: [{ type: "time", max: 67 }] },
    hints: ["Boost needs a fifth of the meter. Tricks, grinds and gold stars refill it.", "Blue speed pads are free speed: line them up."],
    story: { pre: [L("igor", "Everyone hits boost the moment it's full. Then they crawl the last bridge."), L("kuba", "That's... my entire strategy."), L("igor", "Three boosts, under seventy-two seconds. Spend it like it's your last złoty.")],
             post: [L("kuba", "I saved boost for the last bridge and it felt like flying."), L("igor", "Now you're skating with your head.")] } },
  { id: "C4-03", chapter: "C4", kind: "story", city: "wroclaw", title: "Rival Signal", pl: "Sygnał rywala", speaker: "ola", spotlight: "ola",
    briefing: "Win the crew race on Hard.",
    hook: "Ola wants to prove she can win on her own terms, with her own line.",
    requires: ["C4-02"], next: ["C4-04"],
    track: { mode: "race", len: 1800, rivals: 3, diff: "hard", tod: "night", weather: "clear" },
    objectives: [{ type: "place", max: 1 }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }] },
    hints: ["Rivals on Hard sometimes shoot paint from in front. Watch for the aim flash and change lanes."],
    story: { pre: [L("ola", "No team tactics this time. Just my line."), L("igor", "Our crew says the Warsaw kids only win as a pack."), L("ola", "Watch me.")],
             post: [L("igor", "Okay. She doesn't need the pack."), L("ola", "I don't need it. That's not the same as not wanting it.")] } },
  { id: "C4-04", chapter: "C4", kind: "story", city: "wroclaw", title: "Crew Crossing", pl: "Przeprawa ekipy", speaker: "stary", spotlight: "ola",
    briefing: "Three legs: collect 3 of 5 markers, grind 2 seconds, then finish in the top two. Grab 20 gold stars along the way.",
    hook: "A relay-style crossing over three islands, with one shared goal.",
    requires: ["C4-03"], next: ["C5-01"],
    track: { mode: "race", len: 2000, rivals: 3, diff: "hard", tod: "sunset", weather: "clear", w: { rail: 2, stars: 2.4 }, posters: { n: 5, kind: "marker", to: 0.3 }, rails: { n: 4, from: 0.38, to: 0.62 }, stages: [0.34, 0.67] },
    stages: [{ title: "Leg 1: Markers" }, { title: "Leg 2: Rails" }, { title: "Leg 3: Sprint" }],
    objectives: [{ type: "collect", kind: "marker", n: 3, stage: 0 }, { type: "grind", sec: 2, stage: 1 }, { type: "place", max: 2 }, { type: "stars", n: 20 }],
    medals: { silver: [{ type: "stars", n: 30 }], gold: [{ type: "stars", n: 30 }, { type: "place", max: 1 }] },
    hints: ["Each leg ends at a banner arch. Finish its task before you reach it."],
    story: { pre: [L("stary", "Three legs, one goal. The stars are shared: everyone's pickups count."), L("ola", "I'll take the first leg. And the second. And—"), L("stara", "Ola. We're a crew. Let us carry something.")],
             post: [L("ola", "That felt good. Having people to hand the line to."), L("igor", "Bridge crew's in. We'll bring the arches."), L("stary", "One more city on the notes: Gdańsk, by the sea.")] } },

  /* ===== Chapter 5: Gdańsk ===== */
  { id: "C5-01", chapter: "C5", kind: "story", city: "gdansk", title: "Wind Off the Water", pl: "Wiatr od morza", speaker: "hania", spotlight: null,
    briefing: "Finish the rainy harbour run in under 80 seconds, with no more than 3 crashes.",
    hook: "The Baltic weather rolls in. Hania wants to see if the crew can skate in it.",
    requires: ["C4-04"], next: ["C5-02", "L-GDA"],
    track: { mode: "race", len: 1600, rivals: 0, diff: "hard", tod: "day", weather: "rain" },
    objectives: [{ type: "crashes", max: 3 }, { type: "time", max: 80 }, { type: "finish" }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }] },
    hints: ["Rain doesn't change your grip, but it hides things. Watch for trams and people crossing."],
    story: { pre: [L("hania", "Welcome to Gdańsk. It's raining. It's always raining. Skate anyway."), L("kuba", "My shoes are already wet. My soul is wet."), L("hania", "Under eighty seconds, three falls at most. The harbour doesn't wait.")],
             post: [L("hania", "You skate the rain like locals. Almost.")] } },
  { id: "C5-02", chapter: "C5", kind: "story", city: "gdansk", title: "Hidden Harbor", pl: "Ukryty port", speaker: "ola", spotlight: "ola",
    briefing: "Find 3 of the 4 gold finds hanging high above the kickers.",
    hook: "Ola goes looking for Rysiek's last marked spot, somewhere in the docks.",
    requires: ["C5-01"], next: ["C5-03"],
    track: { mode: "race", len: 1700, rivals: 0, diff: "hard", tod: "sunset", weather: null, finds: { n: 4 } },
    objectives: [{ type: "collect", kind: "find", n: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "find", n: 4 }], gold: [{ type: "collect", kind: "find", n: 4 }, { type: "crashes", max: 0 }] },
    hints: ["Line up with the kicker under each find. Go straight up: no flips needed."],
    story: { pre: [L("ola", "The last page of the notes is just a drawing of cranes and a star."), L("hania", "That's the old dock. Nobody skates there anymore. Well, nobody but me."), L("ola", "Then show me. I'll find the rest myself.")],
             post: [L("ola", "Rysiek's star. He painted it on the dock wall years ago, on the legal side."), L("hania", "You could've asked me where it was."), L("ola", "Next time I will. Promise.")] } },
  { id: "C5-03", chapter: "C5", kind: "story", city: "gdansk", title: "Keep It Rolling", pl: "Nie zatrzymuj się", speaker: "hania", spotlight: "ola",
    briefing: "A 70-second score run: 12,000 points and a 2,000-point combo. Up to 4 crashes allowed.",
    hook: "Endurance session on the waterfront. Falling is fine. Getting back up is the skill.",
    requires: ["C5-02"], next: ["C5-04"],
    track: { mode: "score", duration: 70, rivals: 0, diff: "hard", tod: null, weather: null },
    objectives: [{ type: "score", min: 12000 }, { type: "combo", min: 2000 }, { type: "crashes", max: 4 }],
    medals: { silver: [{ type: "score", min: 20000 }], gold: [{ type: "score", min: 30000 }] },
    hints: ["Bank combos often: a crash only loses the combo you're carrying."],
    story: { pre: [L("hania", "Seventy seconds, non-stop. You'll fall. Everyone falls."), L("ola", "And?"), L("hania", "And the crew cheers you back up. That's the part people remember.")],
             post: [L("stara", "We counted. Every time you got up, you went bigger."), L("ola", "Because you lot wouldn't stop yelling.")] } },
  { id: "C5-04", chapter: "C5", kind: "story", city: "gdansk", title: "Baltic Jam", pl: "Bałtycki jam", speaker: "hania", spotlight: null,
    briefing: "Sunset to night: finish the crew race in the top two.",
    hook: "The Baltic Jam: the harbour lights come on mid-race. Win and Gdańsk joins the festival.",
    requires: ["C5-03"], next: ["C6-01"],
    track: { mode: "race", len: 1900, rivals: 3, diff: "hard", tod: "sunset", todSpeed: 0.022, weather: null },
    objectives: [{ type: "place", max: 2 }],
    medals: { silver: [{ type: "place", max: 1 }], gold: [{ type: "place", max: 1 }, { type: "score", min: 8000 }] },
    hints: ["The light changes during this race: trams get harder to see at night."],
    story: { pre: [L("hania", "Sunset start, night finish. The lights come on halfway."), L("stary", "Last race before home. Make it count.")],
             post: [L("hania", "Harbour crew's in. And this came for you, from Warsaw."), L("krysia", "Message from Pani Krysia: the city gave us the whole square. Come home. It's festival time."), L("kuba", "The WHOLE square?!")] } },

  /* ===== Chapter 6: Warsaw finale ===== */
  { id: "C6-01", chapter: "C6", kind: "story", city: "warsaw", title: "All Roads Lead Home", pl: "Wszystkie drogi prowadzą do domu", speaker: "stary", spotlight: null,
    briefing: "Ride the new festival route and collect 6 of the 8 memory posters, one for every stop on the trip.",
    hook: "Back in Warsaw, the crew rides Rysiek's original line again, now covered in their own posters.",
    requires: ["C5-04"], next: ["C6-02"],
    track: { mode: "race", len: 1700, rivals: 0, diff: "hard", tod: "sunset", weather: "clear", posters: { n: 8, kind: "memory" }, gates: { n: 3, full: true } },
    objectives: [{ type: "collect", kind: "memory", n: 6 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "memory", n: 7 }], gold: [{ type: "collect", kind: "memory", n: 8 }, { type: "crashes", max: 0 }] },
    hints: ["Each poster remembers a city: Łódź, Kraków, Wrocław, Gdańsk, Rzeszów."],
    story: { pre: [L("stary", "Same line as the first morning. Feels different."), L("stara", "It's got our posters on it now. That's the difference."), L("kuba", "And a lot more people waving.")],
             post: [L("stary", "Rysiek drew a map. We filled it in.")] } },
  { id: "C6-02", chapter: "C6", kind: "story", city: "warsaw", title: "Four Voices", pl: "Cztery głosy", speaker: "stara", spotlight: null,
    briefing: "One run, four skaters: Stary lands 3 clean jumps, Stara grinds 2 seconds, Kuba lands 4 different tricks, Ola collects 3 of 5 markers.",
    hook: "The festival opening needs all four voices. The crew hands the board down the line.",
    requires: ["C6-01"], next: ["C6-03"],
    track: { mode: "race", len: 2200, rivals: 0, diff: "hard", tod: "day", weather: "clear", w: { rail: 1.5, ramp: 2 }, rails: { n: 4, from: 0.28, to: 0.46 }, posters: { n: 5, kind: "marker", from: 0.78 }, stages: [0.25, 0.5, 0.75] },
    stages: [{ title: "Stary: precision", char: "stary" }, { title: "Stara: the line", char: "stara" }, { title: "Kuba: variety", char: "kuba" }, { title: "Ola: discovery", char: "ola" }],
    objectives: [{ type: "landings", n: 3, stage: 0 }, { type: "grind", sec: 2, stage: 1 }, { type: "variety", n: 4, stage: 2 }, { type: "collect", kind: "marker", n: 3, stage: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "crashes", max: 2 }], gold: [{ type: "crashes", max: 0 }] },
    hints: ["The skater changes at each banner arch. Finish their task first."],
    story: { pre: [L("stara", "One run, four of us. Every arch, we hand over."), L("stary", "I'll start. Then I let go. That's the hard part for me."), L("ola", "And I take the last leg, with all of you watching. That's the hard part for me.")],
             post: [L("kuba", "We sounded like one band."), L("stara", "Four voices. That's the festival's opening, right there.")] } },
  { id: "C6-03", chapter: "C6", kind: "story", city: "warsaw", title: "Final Signal Qualifier", pl: "Kwalifikacje", speaker: "mc", spotlight: null,
    briefing: "Hit 4 of 5 lane arches, land 10 tricks and finish in the top two.",
    hook: "Every crew from the trip shows up to qualify. The crew has to earn the final slot too.",
    requires: ["C6-02"], next: ["C6-04"],
    track: { mode: "race", len: 2000, rivals: 3, diff: "hard", tod: "sunset", weather: "clear", gates: { n: 5, full: false } },
    objectives: [{ type: "gates", n: 4 }, { type: "tricks", n: 10 }, { type: "place", max: 2 }],
    medals: { silver: [{ type: "gates", n: 5 }], gold: [{ type: "gates", n: 5 }, { type: "place", max: 1 }] },
    hints: ["Tricks count when you land them. A flip that's still turning at touchdown is a crash."],
    story: { pre: [L("mc", "Welcome to Street Signals qualifiers! Crews from Łódź, Kraków, Wrocław and Gdańsk!"), L("bartek", "No favours for the hosts, Warsaw."), L("stary", "Wouldn't want any.")],
             post: [L("mc", "And the Warsaw crew takes the last final slot! Tomorrow night: the festival final!")] } },
  { id: "C6-04", chapter: "C6", kind: "story", city: "warsaw", title: "Street Signals Festival", pl: "Festiwal Uliczne Sygnały", speaker: "mc", spotlight: null,
    briefing: "Three stages: the parade arches, a 1,500-point trick jam, then finish the final race in the top two.",
    hook: "The festival final, through the whole city, with every crew watching.",
    requires: ["C6-03"], next: ["P-01"],
    track: { mode: "race", len: 2700, rivals: 3, diff: "hard", tod: "sunset", todSpeed: 0.012, weather: "clear", gates: { n: 3, full: true, to: 0.3 }, stages: [0.33, 0.66] },
    stages: [{ title: "Parade" }, { title: "Trick Jam" }, { title: "Final Race" }],
    objectives: [{ type: "gates", n: 3, stage: 0 }, { type: "combo", min: 1500, stage: 1 }, { type: "place", max: 2 }],
    medals: { silver: [{ type: "place", max: 1 }], gold: [{ type: "place", max: 1 }, { type: "crashes", max: 0 }] },
    hints: ["Stage 2: bank one combo worth 1,500 before the second banner."],
    story: { pre: [L("mc", "Ladies and gentlemen, the Street Signals Festival final!"), L("krysia", "Your uncle would have loved this. Look at the square."), L("stary", "Let's give them a show.")],
             post: [L("mc", "The Warsaw crew brings it home! Street Signals!"), L("krysia", "Same time next year?"), L("stary", "Next year, someone else plans it. I'll just skate."), L("ola", "Liar."), L("stary", "Okay. We'll plan it together.")] } },

  /* ===== Local challenges: at least one per city ===== */
  { id: "L-WAR", chapter: null, kind: "local", city: "warsaw", title: "Night Tram Dash", pl: "Nocny tramwaj", speaker: "kuba", spotlight: null,
    briefing: "Win a night race through the tram streets.",
    hook: "The last tram of the night and an empty street.",
    requires: ["C1-04"], next: [],
    track: { mode: "race", len: 1800, rivals: 3, diff: "easy", tod: "night", weather: "clear" },
    objectives: [{ type: "place", max: 1 }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }] }, hints: ["Trams use the middle lane. Use the outside lanes in tram zones."],
    story: { pre: [L("kuba", "Last tram's gone. The street is ours.")], post: [L("kuba", "Night Warsaw is the best Warsaw.")] } },
  { id: "L-RZE", chapter: null, kind: "local", city: "rzeszow", title: "Rynek Hill Bomb", pl: "Zjazd na Rynek", speaker: "kuba", spotlight: null,
    briefing: "Land 3 kickers and reach the market square within 70 seconds.",
    hook: "Kuba's cousin swears Rzeszów's hills are the best in the country.",
    requires: ["C1-04"], next: [],
    track: { mode: "race", len: 1450, rivals: 0, diff: "easy", tod: "sunset", weather: "clear", ramps: { n: 6 } },
    objectives: [{ type: "kickers", n: 3 }, { type: "time", max: 70 }, { type: "finish" }],
    medals: { silver: [{ type: "kickers", n: 5 }], gold: [{ type: "kickers", n: 5 }, { type: "time", max: 66 }] }, hints: ["Downhill stretches are faster. Uphill ones slow everyone down."],
    story: { pre: [L("kuba", "My cousin says if you don't bomb the hill, you weren't in Rzeszów."), L("stara", "Then we were in Rzeszów.")], post: [L("kuba", "He was right. Don't tell him.")] } },
  { id: "L-LOD", chapter: null, kind: "local", city: "lodz", title: "Mural Mile", pl: "Mila murali", speaker: "bartek", spotlight: null,
    briefing: "Collect 8 of the 10 mural posters within 60 seconds.",
    hook: "Bartek's tour of the courtyard murals, at full speed.",
    requires: ["C2-02"], next: [],
    track: { mode: "race", len: 1150, rivals: 0, diff: "easy", tod: "day", weather: "clear", posters: { n: 10, kind: "poster" } },
    objectives: [{ type: "collect", kind: "poster", n: 8 }, { type: "time", max: 60 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "poster", n: 9 }], gold: [{ type: "collect", kind: "poster", n: 10 }] }, hints: [],
    story: { pre: [L("bartek", "Every courtyard in this street has a mural. Ten of them. Sixty seconds.")], post: [L("bartek", "Now you've seen Łódź.")] } },
  { id: "L-KRA", chapter: null, kind: "local", city: "krakow", title: "Dragon's Line", pl: "Smocza linia", speaker: "zosia", spotlight: null,
    briefing: "Grind for 5 seconds in total along the old ledges.",
    hook: "Zosia's favourite ledge line, named after the city's dragon legend.",
    requires: ["C3-02"], next: [],
    track: { mode: "race", len: 1500, rivals: 0, diff: "easy", tod: "night", weather: "clear", w: { rail: 1.5, tall2: 0.3 }, rails: { n: 9 } },
    objectives: [{ type: "grind", sec: 5 }, { type: "finish" }],
    medals: { silver: [{ type: "grind", sec: 7.5 }], gold: [{ type: "grind", sec: 10 }] }, hints: ["Rails come every few seconds. Stay in their lane and jump just before each one."],
    story: { pre: [L("zosia", "The dragon's line. Ledges all the way to the river.")], post: [L("zosia", "The dragon approves.")] } },
  { id: "L-WRO", chapter: null, kind: "local", city: "wroclaw", title: "Gnome Hunt", pl: "Polowanie na krasnale", speaker: "igor", spotlight: null,
    briefing: "Find 3 of the 5 gnomes hanging above the kickers.",
    hook: "Wrocław's little bronze gnomes are everywhere, if you look up.",
    requires: ["C4-01"], next: [],
    track: { mode: "race", len: 1600, rivals: 0, diff: "hard", tod: "day", weather: "clear", finds: { n: 5 } },
    objectives: [{ type: "collect", kind: "find", n: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "collect", kind: "find", n: 4 }], gold: [{ type: "collect", kind: "find", n: 5 }] }, hints: ["Each gnome hangs above a kicker. Ride straight up the ramp."],
    story: { pre: [L("igor", "Five gnomes, hidden up high. Locals know where. Do you?")], post: [L("igor", "You're practically local now.")] } },
  { id: "L-GDA", chapter: null, kind: "local", city: "gdansk", title: "Harbour Fog", pl: "Mgła w porcie", speaker: "hania", spotlight: null,
    briefing: "Finish the night rain run with at most 3 crashes.",
    hook: "Hania's night route, when the harbour lights blur in the rain.",
    requires: ["C5-01"], next: [],
    track: { mode: "race", len: 1700, rivals: 0, diff: "hard", tod: "night", weather: "rain" },
    objectives: [{ type: "crashes", max: 3 }, { type: "finish" }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }] }, hints: ["Lamps light the road, but trams and people still appear late. Stay in the outside lanes."],
    story: { pre: [L("hania", "Night, rain, harbour. Three falls, tops.")], post: [L("hania", "You can skate my harbour anytime.")] } },

  /* ===== Postgame ===== */
  { id: "P-01", chapter: null, kind: "post", city: "warsaw", title: "Festival Encore", pl: "Bis", speaker: "mc", spotlight: null,
    briefing: "Encore: win an Expert night race through Warsaw.",
    hook: "The crowd wants one more.",
    requires: ["C6-04"], next: [],
    track: { mode: "race", len: 2300, rivals: 3, diff: "expert", tod: "night", weather: "clear" },
    objectives: [{ type: "place", max: 1 }],
    medals: { silver: [{ type: "crashes", max: 1 }], gold: [{ type: "crashes", max: 0 }] }, hints: [],
    story: { pre: [L("mc", "One more! One more!")], post: [L("mc", "Jazda! See you next year!")] } }
];
for (const m of MISSIONS) m.rewardId = m.rewardId || "mission:" + m.id;

const STORY = {
  intro: [L("stary", "Every summer my uncle Rysiek ran a skate day in a Praga courtyard. Posters, music, kids from every block."), L("stary", "He kept notes: routes through five cities, drawn for skating. Nobody's ridden them in twenty years."), L("stara", "So we ride them. City by city. And at the end—"), L("kuba", "—a festival! With a stage! And zapiekanki!"), L("ola", "Let's just see if Warsaw still remembers us first.")],
  ending: [L("krysia", "Look at that square. Five cities of kids, one festival."), L("stary", "We didn't build it. We just connected the dots Rysiek drew."), L("stara", "And drew a few new ones."), L("kuba", "Same time next year?"), L("ola", "Same crew. Jazda!")]
};

/* ---------- objectives ----------
   kind: count (reach n, can complete mid-run), final (judged at the end), limit (fails the moment it's exceeded) */
const OBJ = {
  finish:     { kind: "final", label: () => "Reach the finish", val: s => s.finished ? 1 : 0, ok: (o, v) => v >= 1 },
  gates:      { kind: "count", label: o => `Checkpoints`, val: s => s.gatesHit, need: o => o.n },
  comboGates: { kind: "count", label: o => `Arches with combo running`, val: s => s.comboGates, need: o => o.n },
  collect:    { kind: "count", label: o => ({ marker: "Route markers", poster: "Posters", memory: "Memory posters", find: "Gold finds" }[o.kind] || "Items"), val: (s, o) => s.collect[o.kind] || 0, need: o => o.n },
  score:      { kind: "final", label: o => `Score ${fmtN(o.min)}`, val: s => s.score, need: o => o.min },
  combo:      { kind: "count", label: o => `Bank a ${fmtN(o.min)} combo`, val: s => s.bestBank, need: o => o.min },
  tricks:     { kind: "count", label: o => `Land tricks`, val: s => s.tricks, need: o => o.n },
  variety:    { kind: "count", label: o => `Different tricks`, val: s => s.distinct.length, need: o => o.n },
  grind:      { kind: "count", label: o => `Grind ${o.sec} s`, val: s => s.grindT, need: o => o.sec, sec: true },
  manual:     { kind: "count", label: o => `Manual ${o.sec} s`, val: s => s.manualT, need: o => o.sec, sec: true },
  landings:   { kind: "count", label: o => `Clean landings`, val: s => s.landings, need: o => o.n },
  kickers:    { kind: "count", label: o => `Kicker landings`, val: s => s.kickers, need: o => o.n },
  jumps:      { kind: "count", label: o => `Jumps`, val: s => s.jumps, need: o => o.n },
  boosts:     { kind: "count", label: o => `Use boost`, val: s => s.boosts, need: o => o.n },
  stars:      { kind: "count", label: o => `Gold stars`, val: s => s.stars, need: o => o.n },
  place:      { kind: "final", label: o => o.max === 1 ? "Finish 1st" : `Finish top ${o.max}`, val: s => s.finished ? s.place : 99, ok: (o, v) => v <= o.max },
  time:       { kind: "limit", label: o => `Within ${fmtT(o.max)}`, val: s => s.time, ok: (o, v) => v <= o.max, failMsg: () => "Out of time" },
  crashes:    { kind: "limit", label: o => o.max === 0 ? "No crashes" : `At most ${o.max} crash${o.max > 1 ? "es" : ""}`, val: s => s.crashes, ok: (o, v) => v <= o.max, failMsg: o => `Too many crashes (${o.max + 1})` }
};
const fmtN = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const fmtT = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const freshStats = () => ({ gatesHit: 0, gatesMissed: 0, comboGates: 0, collect: {}, score: 0, bestBank: 0, tricks: 0, distinct: [], grindT: 0, manualT: 0, landings: 0, kickers: 0, jumps: 0, boosts: 0, stars: 0, crashes: 0, time: 0, place: 99, finished: false });

/* Live tracker for one attempt. Feed it events; it never touches the UI. */
class MissionRun {
  constructor(def) {
    this.def = def; this.state = "running"; this.reason = ""; this.stage = 0; this.nextGate = 0; this.log = [];
    this.stats = freshStats(); this.stageStats = (def.stages || [{}]).map(freshStats);
    this.objectives = def.objectives.map(o => ({ ...o }));
  }
  get stageCount() { return (this.def.stages || [{}]).length; }
  statsFor(o) { return o.stage === undefined ? this.stats : this.stageStats[o.stage]; }
  value(o) { return OBJ[o.type].val(this.statsFor(o), o); }
  met(o) {
    const T = OBJ[o.type], v = this.value(o);
    if (T.ok) return T.ok(o, v);
    return v >= T.need(o);
  }
  progress(o) { const T = OBJ[o.type]; return T.need ? { v: this.value(o), n: T.need(o), sec: !!T.sec } : null; }
  label(o) { return (o.stage !== undefined && this.def.stages ? (this.def.stages[o.stage].title + ": ") : "") + OBJ[o.type].label(o); }
  /** Apply one game event. */
  event(e) {
    if (this.state !== "running") return;
    const bump = (k, n = 1) => { this.stats[k] += n; this.stageStats[this.stage][k] += n; };
    switch (e.type) {
      case "jump": bump("jumps"); break;
      case "land": if (e.clean) { bump("landings"); if (e.kicker) bump("kickers"); } break;
      case "trick": bump("tricks"); for (const st of [this.stats, this.stageStats[this.stage]]) if (!st.distinct.includes(e.name)) st.distinct.push(e.name); break;
      case "bank": for (const st of [this.stats, this.stageStats[this.stage]]) st.bestBank = Math.max(st.bestBank, e.gained); break;
      case "crash": bump("crashes"); break;
      case "boost": bump("boosts"); break;
      case "star": bump("stars"); break;
      case "collect": for (const st of [this.stats, this.stageStats[this.stage]]) st.collect[e.kind] = (st.collect[e.kind] || 0) + 1; break;
      case "gate": {
        if (e.idx < this.nextGate) break;                        // already counted: ignore repeats
        const skipped = e.idx - this.nextGate;                   // gates passed out of order count as missed
        if (skipped > 0) { bump("gatesMissed", skipped); if (this.strictGates()) return this.fail(`Missed checkpoint ${this.nextGate + 1}`); }
        this.nextGate = e.idx + 1;
        if (e.hit) { bump("gatesHit"); if (e.combo) bump("comboGates"); }
        else { bump("gatesMissed"); if (this.strictGates()) return this.fail(`Missed checkpoint ${e.idx + 1}`); }
        break;
      }
      case "stageEnd": {
        if (e.idx !== this.stage) break;
        const left = this.objectives.filter(o => o.stage === this.stage && !this.met(o));
        if (left.length) return this.fail(`${this.label(left[0])} not done`);
        if (this.stage < this.stageCount - 1) { this.stage++; this.log.push("stage:" + this.stage); }
        break;
      }
      case "finish": this.stats.finished = true; this.stageStats[this.stage].finished = true; this.stats.place = this.stageStats[this.stage].place = e.place || 1;
        this.stats.score = e.score; this.stats.time = e.time; return this.complete();
    }
    this.checkLimits();
  }
  strictGates() { return this.objectives.some(o => o.type === "gates" && o.strict); }
  /** Per-frame: time, score, grind/manual seconds. */
  tick(dt, snap) {
    if (this.state !== "running") return;
    this.stats.time = snap.time; this.stats.score = snap.score; this.stats.place = snap.place || this.stats.place;
    for (const st of [this.stats, this.stageStats[this.stage]]) { if (snap.grinding) st.grindT += dt; if (snap.manual) st.manualT += dt; st.score = snap.score; st.time = snap.time; }
    this.checkLimits();
  }
  checkLimits() {
    for (const o of this.objectives) if (OBJ[o.type].kind === "limit" && (o.stage === undefined || o.stage === this.stage) && !this.met(o)) return this.fail(OBJ[o.type].failMsg(o));
  }
  fail(reason) { if (this.state === "running") { this.state = "failed"; this.reason = reason; } }
  complete() {
    const left = this.objectives.filter(o => !this.met(o));
    if (left.length) return this.fail(`${this.label(left[0])}${this.progress(left[0]) ? " " + this.fmtProg(left[0]) : ""}`);
    this.state = "complete";
  }
  fmtProg(o) { const p = this.progress(o); if (!p) return ""; return p.sec ? `${Math.min(p.v, p.n).toFixed(1)}/${p.n} s` : `${fmtN(Math.min(p.v, p.n))}/${fmtN(p.n)}`; }
  /** Medal for a completed run: 1 bronze, 2 silver, 3 gold, 0 none. */
  medal() {
    if (this.state !== "complete") return 0;
    const pass = list => (list || []).every(c => { const T = OBJ[c.type], v = T.val(this.stats, c); return T.ok ? T.ok(c, v) : v >= T.need(c); });
    const m = this.def.medals || {};
    if (!pass(m.silver)) return 1;
    if (!pass(m.gold)) return 2;
    return 3;
  }
  summary() {
    return { id: this.def.id, state: this.state, success: this.state === "complete", reason: this.reason, medal: this.medal(),
      objectives: this.objectives.map(o => ({ label: this.label(o), done: this.met(o), prog: this.fmtProg(o) })), stats: { ...this.stats, distinct: this.stats.distinct.slice() } };
  }
}

/* ---------- validator ---------- */
function validateCampaign(ctx = {}) {
  const cities = ctx.cities || null, chars = ctx.chars || ["stary", "stara", "kuba", "ola"], errors = [], ids = new Set(), rewards = new Set();
  const byId = {};
  for (const m of MISSIONS) {
    const where = m.id || "(no id)";
    if (!m.id || !/^(C[1-6]-0[1-4]|L-[A-Z]{3}|P-\d\d)$/.test(m.id)) errors.push(`${where}: bad id`);
    if (ids.has(m.id)) errors.push(`${where}: duplicate id`); ids.add(m.id); byId[m.id] = m;
    if (rewards.has(m.rewardId)) errors.push(`${where}: duplicate rewardId`); rewards.add(m.rewardId);
    for (const f of ["title", "briefing", "hook", "speaker", "city", "kind"]) if (!m[f]) errors.push(`${where}: missing ${f}`);
    if (!SPEAKERS[m.speaker]) errors.push(`${where}: unknown speaker ${m.speaker}`);
    if (m.spotlight && !chars.includes(m.spotlight)) errors.push(`${where}: unknown spotlight ${m.spotlight}`);
    if (cities && !cities.includes(m.city)) errors.push(`${where}: unknown city ${m.city}`);
    if (m.chapter && !CHAPTERS.find(c => c.id === m.chapter)) errors.push(`${where}: unknown chapter`);
    if (!m.story || !m.story.pre || !m.story.pre.length || !m.story.post || !m.story.post.length) errors.push(`${where}: missing story`);
    else for (const [sp, en] of [...m.story.pre, ...m.story.post]) { if (!SPEAKERS[sp]) errors.push(`${where}: story speaker ${sp}`); if (!en) errors.push(`${where}: empty line`); }
    const t = m.track || {};
    if (!["race", "score"].includes(t.mode)) errors.push(`${where}: bad track mode`);
    if (t.mode === "race" && !(t.len >= 400 && t.len <= 4000)) errors.push(`${where}: track length out of range`);
    if (t.mode === "score" && !(t.duration >= 20 && t.duration <= 120)) errors.push(`${where}: score duration out of range`);
    if (!["easy", "hard", "expert"].includes(t.diff)) errors.push(`${where}: bad diff`);
    if (t.tod && !["dawn", "day", "sunset", "night"].includes(t.tod)) errors.push(`${where}: bad time of day ${t.tod}`);
    if (t.weather && !["clear", "rain", "snow"].includes(t.weather)) errors.push(`${where}: bad weather ${t.weather}`);
    if (t.rivals !== undefined && !(t.rivals >= 0 && t.rivals <= 3)) errors.push(`${where}: bad rival count`);
    if (!Array.isArray(m.objectives) || !m.objectives.length) errors.push(`${where}: no objectives`);
    const nStages = (m.stages || [{}]).length;
    if ((t.stages || []).length !== nStages - 1) errors.push(`${where}: stage gates (${(t.stages || []).length}) don't match stages (${nStages})`);
    if (m.stages) for (const s of m.stages) if (s.char && !chars.includes(s.char)) errors.push(`${where}: stage char ${s.char}`);
    const checkObj = (o, ctxName) => {
      const T = OBJ[o.type]; if (!T) { errors.push(`${where}: ${ctxName} unknown objective ${o.type}`); return; }
      if (T.need && !(T.need(o) > 0)) errors.push(`${where}: ${ctxName} ${o.type} needs a positive target`);
      if (T.kind === "limit" && !(o.max >= 0)) errors.push(`${where}: ${ctxName} ${o.type} needs max ≥ 0`);
      if (o.type === "place" && !(o.max >= 1 && o.max <= 1 + (t.rivals || 0))) errors.push(`${where}: place ${o.max} impossible with ${t.rivals || 0} rivals`);
      if (o.type === "place" && t.mode !== "race") errors.push(`${where}: place objective needs a race`);
      if (o.type === "finish" && t.mode !== "race") errors.push(`${where}: finish objective needs a finish line`);
      if ((o.type === "gates" || o.type === "comboGates") && !(t.gates && t.gates.n >= o.n)) errors.push(`${where}: ${ctxName} needs ${o.n} gates, track has ${t.gates ? t.gates.n : 0}`);
      if (o.type === "collect") { const have = o.kind === "find" ? (t.finds ? t.finds.n : 0) : (t.posters && t.posters.kind === o.kind ? t.posters.n : 0); if (have < o.n) errors.push(`${where}: ${ctxName} needs ${o.n} ${o.kind}, track has ${have}`); }
      if (o.type === "time" && t.mode === "race" && t.len && o.max < t.len / (22 * ({ easy: 1, hard: 1.12, expert: 1.25 }[t.diff] || 1)) * 0.95) errors.push(`${where}: time ${o.max}s is faster than top speed`);
      if (o.stage !== undefined && !(o.stage >= 0 && o.stage < nStages)) errors.push(`${where}: objective stage out of range`);
    };
    for (const o of m.objectives || []) checkObj(o, "objective");
    for (const tier of ["silver", "gold"]) for (const o of (m.medals || {})[tier] || []) checkObj(o, tier);
    if (!m.medals || !m.medals.silver || !m.medals.gold) errors.push(`${where}: medals need silver and gold`);
  }
  for (const m of MISSIONS) {
    for (const r of m.requires) if (!byId[r]) errors.push(`${m.id}: requires unknown ${r}`);
    for (const n of m.next) { if (!byId[n]) errors.push(`${m.id}: next unknown ${n}`); else if (!byId[n].requires.includes(m.id)) errors.push(`${m.id}: next ${n} doesn't require it back`); }
  }
  // cycles (DFS) and reachability from the roots
  const color = {}; const visit = (id, path) => { if (color[id] === 1) { errors.push(`cycle: ${[...path, id].join(" → ")}`); return; } if (color[id] === 2) return; color[id] = 1; for (const m of MISSIONS) if (m.requires.includes(id)) visit(m.id, [...path, id]); color[id] = 2; };
  for (const m of MISSIONS) if (!m.requires.length) visit(m.id, []);
  for (const m of MISSIONS) if (!color[m.id]) errors.push(`${m.id}: unreachable`);
  // coverage
  for (const ch of CHAPTERS) { const n = MISSIONS.filter(m => m.chapter === ch.id).length; if (n !== 4) errors.push(`${ch.id}: ${n} missions (want 4)`); }
  const story = MISSIONS.filter(m => m.kind === "story"); if (story.length !== 24) errors.push(`story missions: ${story.length} (want 24)`);
  for (const c of chars) if (!story.some(m => m.spotlight === c)) errors.push(`no spotlight mission for ${c}`);
  if (cities) for (const c of cities) if (!MISSIONS.some(m => m.kind === "local" && m.city === c)) errors.push(`city ${c} has no local challenge`);
  return errors;
}

/* ---------- progression (operates on the save object) ---------- */
const MASTERY_LV = [0, 200, 500, 900, 1400];
const SIGNATURE = { stary: { board: "crown", mission: "C1-03" }, stara: { board: "star", mission: "C2-02" }, kuba: { board: "wave", mission: "C3-03" }, ola: { board: "nightstar", mission: "C4-03" } };
const Progress = {
  freshCampaign() { return { done: {}, claimed: {}, rep: 0, seen: {}, introSeen: false, endingSeen: false, assist: false, last: null }; },
  byId(id) { return MISSIONS.find(m => m.id === id); },
  cleared(S, id) { return !!(S.campaign.done[id] && S.campaign.done[id].medal > 0); },
  unlocked(S, id) { const m = this.byId(id); return !!m && m.requires.every(r => this.cleared(S, r)); },
  chapterOpen(S, chId) { const first = MISSIONS.find(m => m.chapter === chId); return !!first && this.unlocked(S, first.id); },
  chapterDone(S, chId) { return MISSIONS.filter(m => m.chapter === chId).every(m => this.cleared(S, m.id)); },
  cityReached(S, city) { return MISSIONS.some(m => m.city === city && m.kind === "story" && this.unlocked(S, m.id)); },
  next(S) { return MISSIONS.find(m => m.kind === "story" && this.unlocked(S, m.id) && !this.cleared(S, m.id)) || null; },
  finished(S) { return this.cleared(S, "C6-04"); },
  medals(S) { const c = [0, 0, 0, 0]; for (const k in S.campaign.done) c[S.campaign.done[k].medal || 0]++; return { bronze: c[1] + c[2] + c[3], silver: c[2] + c[3], gold: c[3] }; },
  masteryLv(xp) { let lv = 1; for (let i = 0; i < MASTERY_LV.length; i++) if (xp >= MASTERY_LV[i]) lv = i + 1; return lv; },
  /** Record a run and grant rewards exactly once per reward key. Returns the breakdown shown on the results screen. */
  apply(S, def, summary, char) {
    const C = S.campaign, rec = C.done[def.id] || (C.done[def.id] = { medal: 0, plays: 0, clears: 0, best: 0 });
    const out = { firstClear: false, newMedal: 0, prevMedal: rec.medal, rep: 0, sp: 0, xp: 0, mastery: 0, notes: [] };
    rec.plays++; C.last = def.id;
    const claim = (key, fn) => { if (C.claimed[key]) return false; C.claimed[key] = true; fn(); return true; };
    const chN = def.chapter ? +def.chapter[1] : 3;
    if (summary.success) {
      rec.clears++; rec.best = Math.max(rec.best, summary.stats.score || 0);
      const medal = summary.medal;
      if (claim(def.rewardId + ":clear", () => { out.rep += 10; out.sp += 1; out.xp += 250 + 50 * chN; out.mastery += 120; })) { out.firstClear = true; out.notes.push("First clear"); }
      else { out.xp += 60; out.mastery += 30; out.notes.push("Replay bonus"); }
      if (medal >= 2 && claim(def.rewardId + ":silver", () => { out.rep += 5; out.xp += 150; out.mastery += 60; })) out.notes.push("Silver medal");
      if (medal >= 3 && claim(def.rewardId + ":gold", () => { out.rep += 5; out.sp += 1; out.xp += 250; out.mastery += 60; })) out.notes.push("Gold medal");
      if (medal > rec.medal) { out.newMedal = medal; rec.medal = medal; }
    } else { out.xp += 20; out.mastery += 10; }
    C.rep += out.rep; S.sp += out.sp; S.xp += out.xp;
    if (char) S.mastery[char] = (S.mastery[char] || 0) + out.mastery;
    return out;
  }
};

/* ---------- save upgrade: v1 (legacy races only) → v2 (campaign) ---------- */
function migrateToV2(s) {
  if (!s || typeof s !== "object") throw new Error("not a save");
  if ((s.v || 0) >= 2) return s;
  s.campaign = s.campaign && typeof s.campaign === "object" ? { ...Progress.freshCampaign(), ...s.campaign } : Progress.freshCampaign();
  s.mastery = { stary: 0, stara: 0, kuba: 0, ola: 0, ...(s.mastery || {}) };
  s.skills = { shot: 0, jump: 0, grind: 0, boost: 0, skin: 0, land: 0, flair: 0, ...(s.skills || {}) };
  s.collect = { ...(s.collect || {}) }; for (const c of ["lodz", "krakow"]) if (!Array.isArray(s.collect[c])) s.collect[c] = [];
  s.v = 2;
  return s;
}
/** Repairs a v2 save in place: wrong types and missing fields get safe defaults, unknown missions are dropped. */
function sanitizeCampaign(s) {
  const f = Progress.freshCampaign();
  if (!s.campaign || typeof s.campaign !== "object") s.campaign = f;
  for (const k of Object.keys(f)) if (typeof s.campaign[k] !== typeof f[k]) s.campaign[k] = f[k];
  for (const id of Object.keys(s.campaign.done)) { const r = s.campaign.done[id]; if (!Progress.byId(id) || !r || typeof r !== "object") { delete s.campaign.done[id]; continue; } r.medal = Math.max(0, Math.min(3, r.medal | 0)); r.plays |= 0; r.clears |= 0; r.best = +r.best || 0; }
  if (!s.mastery || typeof s.mastery !== "object") s.mastery = {};
  for (const c of ["stary", "stara", "kuba", "ola"]) s.mastery[c] = Math.max(0, +s.mastery[c] || 0);
  return s;
}

const API = { SPEAKERS, CHAPTERS, MISSIONS, STORY, OBJ, MissionRun, validateCampaign, Progress, MASTERY_LV, SIGNATURE, migrateToV2, sanitizeCampaign, fmtT };
root.JazdaCampaign = API;
if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
