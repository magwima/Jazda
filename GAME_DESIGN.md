# GAME DESIGN | Jazda! Street Signals (Uliczne Sygnały)

Working subtitle for the campaign update of *Jazda! Polish Streets*. This document describes what is implemented in this repository; the data lives in `js/campaign.js` and the game in `index.html`.

## 1. Player experience
A short, curated street-skating campaign through six Polish cities, built on the existing lane racer (three lanes, jump, flip/grab tricks, rails, manuals, boost, paint shots). The original Quick Race and 90-second Score Run modes are unchanged and remain on the main menu.

## 2. Story: Street Signals
Four friends, Stary, Stara, Kuba and Ola, find Stary's uncle Rysiek's route notes, demo tapes and poster sketches from the nineties. The notes describe skate lines through five cities. The crew rides them city by city, earns the trust of a local crew in each, and ends with a community festival back in Warsaw. Competition, not crime, drives the stakes; all placements of posters are on community boards or legal walls.

**Original secondary characters** (no franchise references): Pani Krysia (runs the Praga community centre, Warsaw), Bartek (Brickyard crew, Łódź), Zosia (Clocktower crew, Kraków), Igor (Bridge crew, Wrocław), Hania (Harbour crew, Gdańsk), Festival MC.

**Arcs**
| Skater | Arc | Spotlight missions |
|---|---|---|
| Stary | Calm anchor who learns to hand over leadership | C1-01, C1-03 (and Four Voices stage 1) |
| Stara | Creative organiser: expression over perfection | C2-02, C2-03 |
| Kuba | Exuberant improviser who learns consistency | C3-01, C3-03 |
| Ola | Independent; learns cooperation doesn't cost autonomy | C4-03, C4-04, C5-02, C5-03 |

Spotlights only preselect a skater in the briefing; every mission can be played with any skater except C6-02 *Four Voices*, which deliberately hands the run to all four in turn.

**Presentation:** portrait + speech panel scenes before and after each mission, a prologue and an epilogue, a credits roll and a postgame. Every scene is skippable (Skip button or Esc) and replayable from the Journal.

## 3. Campaign structure
| Chapter | City | Theme | Climax |
|---|---|---|---|
| 1 First Push | Warsaw | Basic flow, jumping, reading the road | Crew race and first score run |
| 2 Rhythm of the Rails | Łódź (new city) | Combo timing, manuals, rails, route markers | Factory Floor Final |
| 3 Old Streets, New Lines | Kraków (new city) | Precise landings, two-part routes, trick variety | Clocktower Cup |
| 4 Cross the Current | Wrocław | Checkpoint links, boost management, rivals | Crew Crossing relay |
| 5 On the Baltic | Gdańsk | Weather, recovery, exploration | Baltic Jam |
| 6 The Final Signal | Warsaw | Every system, four skaters | Street Signals Festival |

Rzeszów (an existing city) is a side trip: its local challenge unlocks after Chapter 1. Every city has at least one local challenge. Poznań is not part of the existing game, so nothing was retained or added for it.

**Unlocks:** missions unlock by *completion* of their prerequisites, never by medals. Chapter n+1 opens when chapter n's fourth mission is cleared. Local challenges open with their city's chapter. P-01 *Festival Encore* opens after the finale. Łódź and Kraków also open in Quick Race once the campaign reaches them (or with 2 / 5 stars).

## 4. Missions
| ID | Title | City | Type | Win condition | Spotlight / story |
|---|---|---|---|---|---|
| C1-01 | Back on the Board (Znowu na desce) | warsaw | Solo run, easy | Checkpoints 3; Clean landings 3; Reach the finish | ★ stary · Stary finds his uncle's old route notes and calls the crew back together. |
| C1-02 | Find Your Line (Znajdź swoją linię) | warsaw | Solo run, easy | Route markers 6; Reach the finish | The notes mark a line through the city. Stara wants to see if it still works. |
| C1-03 | Crown of the Block (Korona osiedla) | warsaw | Race, 3 rivals, easy | Finish top 2 | ★ stary · Kuba calls Stary the king of the block. Stary has to decide if he wants the crown. |
| C1-04 | First Signal (Pierwszy sygnał) | warsaw | Score run 50s, easy | Score 4,000; At most 3 crashes | Pani Krysia offers the community centre courtyard for a showcase, if the crew can prove it's worth it. |
| C2-01 | Brick City Beat (Rytm ceglanego miasta) | lodz | Solo run, easy | Arches with combo running 4; Reach the finish | Bartek's Brickyard crew judges riders by rhythm: never stop the beat. |
| C2-02 | Poster Run (Plakatowy rajd) | lodz | Solo run, easy | Posters 6; Within 1:02; Reach the finish | ★ stara · Stara designs the showcase poster and wants it on every legal wall in Łódź. |
| C2-03 | Roll the Rails (Po szynach) | lodz | Solo run, easy | Grind 3.5 s 3.5 s; Manual 3 s 3 s; Reach the finish | ★ stara · Stara turns the crew's signal into a line you can ride: rails and manual pads. |
| C2-04 | Factory Floor Final (Finał na hali) | lodz | Solo run, easy | Checkpoints 4; Score 6,000; Reach the finish | The Brickyard crew's showcase: technical lines through the converted factory district. |
| C3-01 | Stone and Speed (Kamień i prędkość) | krakow | Solo run, easy | Kicker landings 4; At most 3 crashes; Reach the finish | ★ kuba · Kuba wants big air. The old cobbles want precision. |
| C3-02 | The Long Way (Dłuższą drogą) | krakow | Solo run, easy | Old Town: Route markers 3; Riverside: Kicker landings 2; Reach the finish | Zosia shows the crew the long way round: two neighbourhoods, two kinds of street. |
| C3-03 | No Broken Combos (Bez przerwanych kombinacji) | krakow | Solo run, easy | Different tricks 5; Bank a 1,200 combo; At most 2 crashes; Reach the finish | ★ kuba · Kuba keeps throwing the same flip. Consistency means variety under control. |
| C3-04 | Clocktower Cup (Puchar Wieży) | krakow | Race, 3 rivals, easy | Finish top 2 | The Clocktower Cup: Kraków's oldest street race, and the crew's ticket into the local network. |
| C4-01 | Over the Water (Nad wodą) | wroclaw | Solo run, hard | Checkpoints 5; Reach the finish | Igor's Bridge crew links the islands with checkpoint arches. Miss one and the chain breaks. |
| C4-02 | Battery of Boost (Bateria doładowania) | wroclaw | Solo run, hard | Use boost 3; Within 1:12; Reach the finish | Boost is a battery, not a button. Igor wants to see the crew manage it. |
| C4-03 | Rival Signal (Sygnał rywala) | wroclaw | Race, 3 rivals, hard | Finish 1st | ★ ola · Ola wants to prove she can win on her own terms, with her own line. |
| C4-04 | Crew Crossing (Przeprawa ekipy) | wroclaw | Race, 3 rivals, hard | Leg 1: Markers: Route markers 3; Leg 2: Rails: Grind 2 s 2 s; Finish top 2; Gold stars 20 | ★ ola · A relay-style crossing over three islands, with one shared goal. |
| C5-01 | Wind Off the Water (Wiatr od morza) | gdansk | Solo run, hard | At most 3 crashes; Within 1:20; Reach the finish | The Baltic weather rolls in. Hania wants to see if the crew can skate in it. |
| C5-02 | Hidden Harbor (Ukryty port) | gdansk | Solo run, hard | Gold finds 3; Reach the finish | ★ ola · Ola goes looking for Rysiek's last marked spot, somewhere in the docks. |
| C5-03 | Keep It Rolling (Nie zatrzymuj się) | gdansk | Score run 70s, hard | Score 12,000; Bank a 2,000 combo; At most 4 crashes | ★ ola · Endurance session on the waterfront. Falling is fine. Getting back up is the skill. |
| C5-04 | Baltic Jam (Bałtycki jam) | gdansk | Race, 3 rivals, hard | Finish top 2 | The Baltic Jam: the harbour lights come on mid-race. Win and Gdańsk joins the festival. |
| C6-01 | All Roads Lead Home (Wszystkie drogi prowadzą do domu) | warsaw | Solo run, hard | Memory posters 6; Reach the finish | Back in Warsaw, the crew rides Rysiek's original line again, now covered in their own posters. |
| C6-02 | Four Voices (Cztery głosy) | warsaw | Solo run, hard | Stary: precision: Clean landings 3; Stara: the line: Grind 2 s 2 s; Kuba: variety: Different tricks 4; Ola: discovery: Route markers 3; Reach the finish | The festival opening needs all four voices. The crew hands the board down the line. |
| C6-03 | Final Signal Qualifier (Kwalifikacje) | warsaw | Race, 3 rivals, hard | Checkpoints 4; Land tricks 10; Finish top 2 | Every crew from the trip shows up to qualify. The crew has to earn the final slot too. |
| C6-04 | Street Signals Festival (Festiwal Uliczne Sygnały) | warsaw | Race, 3 rivals, hard | Parade: Checkpoints 3; Trick Jam: Bank a 1,500 combo; Finish top 2 | The festival final, through the whole city, with every crew watching. |
| L-WAR | Night Tram Dash (Nocny tramwaj) | warsaw | Race, 3 rivals, easy | Finish 1st | The last tram of the night and an empty street. |
| L-RZE | Rynek Hill Bomb (Zjazd na Rynek) | rzeszow | Solo run, easy | Kicker landings 3; Within 1:10; Reach the finish | Kuba's cousin swears Rzeszów's hills are the best in the country. |
| L-LOD | Mural Mile (Mila murali) | lodz | Solo run, easy | Posters 8; Within 1:00; Reach the finish | Bartek's tour of the courtyard murals, at full speed. |
| L-KRA | Dragon's Line (Smocza linia) | krakow | Solo run, easy | Grind 5 s 5 s; Reach the finish | Zosia's favourite ledge line, named after the city's dragon legend. |
| L-WRO | Gnome Hunt (Polowanie na krasnale) | wroclaw | Solo run, hard | Gold finds 3; Reach the finish | Wrocław's little bronze gnomes are everywhere, if you look up. |
| L-GDA | Harbour Fog (Mgła w porcie) | gdansk | Solo run, hard | At most 3 crashes; Reach the finish | Hania's night route, when the harbour lights blur in the rain. |
| P-01 | Festival Encore (Bis) | warsaw | Race, 3 rivals, expert | Finish 1st | The crowd wants one more. |

Objective thresholds were tuned against the actual game with the mission bot (`tests/missions.mjs`, Expert-skill autopilot) and are draft creative content, like the dialogue.

### Exploration in a lane racer
The game is a lane racer, so exploration is implemented the way the brief allows for that architecture: lane-specific checkpoint arches and route markers that make you choose lines, two-section routes with a banner arch between them (C3-02), gold finds hanging above kickers (C3-02, C5-02, L-WRO), and the campaign map of unlockable city routes. No fake open world.

## 5. Mission engine (`MissionRun`)
Objectives are data; evaluation is independent of UI and rendering. The game feeds events: `jump`, `land {clean, kicker}`, `trick {name}`, `bank {gained}`, `crash`, `boost`, `star`, `collect {kind}`, `gate {idx, hit, combo}`, `stageEnd {idx}`, `finish {place, score, time}`, plus a per-frame `tick` with time, score, grinding and manual.

| Type | Kind | Meaning |
|---|---|---|
| finish | final | reach the finish line |
| gates | count | checkpoint arches hit (lane or full width); `strict` fails on a miss; repeated or out-of-order events are ignored or counted as missed |
| comboGates | count | arches reached with a combo running |
| collect | count | `marker`, `poster`, `memory` or `find` pickups |
| score | final | banked score at the end |
| combo | count | best single banked combo |
| tricks, variety | count | landed tricks; distinct trick names |
| grind, manual | count | seconds |
| landings, kickers, jumps | count | clean landings; clean landings after a kicker; ollies |
| boosts, stars | count | boost activations; gold stars |
| place | final | finishing position |
| time | limit | fails the moment the clock passes it |
| crashes | limit | fails the moment it is exceeded |

**Stages:** objectives may carry `stage`; stage statistics are counted separately, and a banner arch (`stageEnd`) checks the stage's objectives before the next stage starts. A stage can switch the skater (`stages[i].char`).
**Medals:** bronze = complete, silver/gold = extra criteria judged on the whole run.
**Retry:** missions always restart from the beginning (short runs, 40–110 s).

## 6. Progression
1. **Reputation:** +10 per first clear, +5 for the first silver, +5 for the first gold.
2. **Skater mastery:** XP for the skater you used (120 first clear, 30 replay, 10 fail, +60 per new medal). Levels at 0/200/500/900/1400 XP. Mastery 3 (or the spotlight mission) unlocks the skater's signature board.
3. **Skill tree:** three branches. Flow (Turbo Tank, Big Ollie), Control (Grind Master, Soft Landing, Thick Skin), Style (Flow State, Paint Shot). 3 tiers each, cost 1/2/3, buying asks for confirmation, Refund = free respec. Soft Landing needs Grind Master 1. New perks are small and capped (flip save threshold 78% → 55%; combo grace +0.15 s per tier; +20% for a new trick in a combo at tier 3).
4. **Cosmetics:** signature boards The Crown (Stary), The Star (Stara), The Wave (Kuba), Nightstar (Ola), and the Street Signals festival deck (finale). Deck art is drawn on the board underside in 3D and shown in the Garage. Existing boards, decals, trails and poses are unchanged.
5. **Crew journal:** story scenes, crew bios with mastery, cities with local challenges and hidden items, records.

**Idempotent rewards:** every reward is keyed (`mission:C2-03:clear`, `…:silver`, `…:gold`) in `S.campaign.claimed`; replays give a capped 60 XP. Skill points come from first clears (1) and first golds (1) in addition to the existing race rewards.

## 7. Saves
`SAVE_VERSION` 2. v1 saves are migrated by `JazdaCampaign.migrateToV2` (adds `campaign`, `mastery`, the two new skills and the two new cities' collectible arrays, keeps everything else). A copy of the old save is kept under `polish-streets-save-backup-v1`. Unreadable saves are kept under `polish-streets-save-corrupt` and the player is told. `sanitizeCampaign` repairs wrong types and drops unknown mission IDs. Saves stay in the browser (no account, no network) and do not sync between devices; Options says so.

## 8. Data model (example)
```js
{ id: "C2-03", chapter: "C2", kind: "story", city: "lodz", title: "Roll the Rails", pl: "Po szynach", speaker: "stara", spotlight: "stara",
  briefing: "...", hook: "...", requires: ["C2-02"], next: ["C2-04"],
  track: { mode: "race", len: 1500, rivals: 0, diff: "easy", tod: "sunset", weather: "clear", w: { rail: 2 }, rails: { n: 7 } },
  objectives: [{ type: "grind", sec: 3.5 }, { type: "manual", sec: 3 }, { type: "finish" }],
  medals: { silver: [{ type: "grind", sec: 5.5 }], gold: [{ type: "grind", sec: 7.5 }, { type: "manual", sec: 5 }] },
  hints: ["..."], story: { pre: [["stara", "..."]], post: [["bartek", "..."]] }, rewardId: "mission:C2-03" }
```
`track` fields: `len` in segments (~22 per second on Easy), `rivals` 0–3, `tod`/`weather` fixed or null (player's choice), `w` obstacle-mix weights, and markers: `gates {n, full, from, to}`, `posters {n, kind}`, `finds {n}`, `rails {n}`, `ramps {n}`, `stages [fractions]`. Markers are placed deterministically from the mission ID and their lanes are cleared of obstacles.

## 9. How to extend
- **Add a mission:** add an object to `MISSIONS` in `js/campaign.js`, link it with `requires`/`next`, run `node --test tests/unit.mjs` (the validator lists any problem) and `node tests/missions.mjs 8793 <ID>` to check the bot can clear it.
- **Add a city:** add entries to `CITIES`, `CITY_KEYS`, `CITY_UNLOCK`, `SKIES`, `GROUND`, the building palettes/styles in `building()`/`makeCitySprites()`, `makeSkyline()` colours and landmarks, tram colours, `SONGS`, a collectible sprite (`SPR.c_<collect>` + HD twin) and `freshSave().collect`. Then give it a local challenge so the validator passes.
- **Add a skater:** add to `CHARS`/`CHAR_KEYS`, sprite sheets `assets/chars/<key>_{back,front}.webp` (rendered by `tools/render-sprites.mjs`), a model in `assets/manifest.json`, and `SIGNATURE`/mastery entries in `js/campaign.js`.
- **Add a deck skin:** add a `BOARDS` entry with `art: "<name>"` and draw it in `drawDeckArt()`.
