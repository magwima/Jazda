# TEST PLAN | Jazda! Street Signals

All tests run against the real game in headless Chromium (SwiftShader WebGL, no GPU) or in Node. Results of the latest run are recorded in PRODUCTION_STATUS.md with dates and evidence paths.

## Commands
| Suite | Command | What it proves |
|---|---|---|
| Unit + data validator | `node --test tests/unit.mjs` | Mission engine semantics (complete, partial, out-of-order/repeat checkpoints, strict misses, crash and time limits, stages, events after the end), medals, validator (duplicate IDs, bad links, cycles/unreachable, impossible objectives, unknown types, marker counts), progression (reward once, replay cap, medal upgrade once, unlock graph, full story reachable, mastery), save migration from a v1 fixture, corrupted-save repair |
| Mission bot | `node tests/missions.mjs 8793 [--tries=3] [ids]` | Every one of the 31 missions is played by the autopilot (same physics and inputs as a player, Expert-skill brain) and completed; reports medal, time, score, crashes and each objective |
| E2E scenarios | `node tests/e2e.mjs 8793 [A-I]` | Brief §12 scenarios A–I (below), Pass/Fail per scenario, screenshots in `evidence/e2e` |
| Smoke | `node tests/smoke.mjs 8793` | Clicks every control on every legacy screen; 25 s autopilot race in every city × mode × renderer (36 runs) with pause/resume and renderer switches; resizes; attract memory |
| Screens | `node tests/screens.mjs <out> 8793` | Screenshot of every screen and a race per city in 3D and HD, console errors |
| Performance | `node tests/perf.mjs 8793 3d warsaw` / `hd` | 240 synchronised frames with four skaters: p50/p95 frame time, draw calls, triangles, heap, bytes loaded |
| GPU memory | `node tests/leak.mjs 8793` | Textures/geometries across repeated races |
| Mechanics | `node tests/mech.mjs 8793` | Jump buffer, sketchy landing save, Late Catch |

Browser suites need Playwright and `CHROME=/path/to/chromium`. Scenario I needs the repo served under `/Jazda/` on port+2 (e.g. `mkdir srv && ln -s $PWD srv/Jazda && cd srv && python3 -m http.server 8795`).

## World Tour (2.2.0)
- `node --test tests/unit.mjs`: track data validator (lengths, gap and crossing fairness, overlapping set pieces), unlock chain, medals.
- `node tests/world.mjs 8793`: every track raced to the finish by bots (3D and HD), checks finite physics, 100–240 s race time, power-ups collected and used, crossings active, decks ridden, result line shown and saved.
- `node tests/perf.mjs 8793 3d warsaw neon`: frame time on a World Tour track.

## Scenarios (brief §12)
- **A** Fresh profile → intro scene → tutorial briefing → scene → mission played to the end → rewards and unlock → outro → next briefing → replay gives no duplicate reward → reload keeps progress.
- **B** Legacy v1 save → migration keeps XP, stars, wins, hidden items, boards, skills, bests, options; backup kept → Quick Race (3 rivals) and Score Run finish.
- **C** Each skater: select, Garage, start, steer, jump, trick, crash and recover with protection, pause stops the clock, resume, finish, retry.
- **D** Every mission: markers and rivals match its data, crash limits fail, rewards granted once (full completion is the mission bot).
- **E** Every city in Race and Score Run with night/rain and day/snow; every city has a local challenge.
- **F** 360×640, 844×390 and 1920×1080 layouts without horizontal overflow; touch detection; arrow keys and Enter/Space in menus; tab hidden pauses; resize mid-race; audio unlocks on input.
- **G** 3D with models, switch to HD and back, missing models fall back to HD and still render.
- **H** 15+ minutes of simulated play across missions, cities and renderers with bounded memory and no errors.
- **I** Served under `/Jazda/`: no 404s, no requests outside the subpath except fonts, models and sheets load, reload works.

## Not testable here (owner follow-up)
Real phones and tablets, game controllers, screen readers, real GPUs (frame rates in this sandbox are CPU-rendered and far slower than any real device), WebGL context loss, Safari/Firefox.
