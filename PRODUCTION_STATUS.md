# PRODUCTION STATUS | Jazda! Street Signals

Last updated: 2026-12-26 (UTC). Brief: JAZDA_MASTER_PRODUCTION_PROMPT.md. Update this file at the end of every work chunk.

```text
Branch / current commit: jazda-campaign-overhaul (see `git log -1`; release candidate built on main 3984ce1)
Current gate:            G9 Release — authorized and pushed; live check pending
Completed and verified:  G0–G8 (evidence below)
Actual run/test commands: see "Commands" (all run on this branch, results below)
Evidence paths and measurements: local workspace /home/claude/evidence (not committed; screenshots too large for the Pages site)
Open bugs and severity:  none P0/P1 known; P2/P3 listed below
Approved scope adjustments: none requested; deviations recorded under "Scope notes" for owner review
Blocked tasks / required owner action: open https://magwima.github.io/Jazda/ and confirm the live checks below (this workspace cannot reach github.io)
Next concrete implementation task: owner live check; if it fails, fix on the branch or roll back with `git revert -m 1 d3807c9`
Deployment authorization/status: authorized by the owner 2026-12-26 for f811e59; merged as d3807c9 (tree identical to f811e59) and pushed to main 15:33 UTC; GitHub Pages serves main. Live site not yet verified from here
```

## 2.1.0 — street props and buildings (2026-12-26)
Owner's five Meshy collections split into 31 props (`assets/models/props`, 5.8 MB). e2e A–I 9/9 pass (`evidence/e2e21`), unit 19/19, props-missing fallback checked. Perf (SwiftShader, Warsaw 3D): p50 362.8 ms, 646 draw calls (was 883), 762k triangles (was 499k), 9.5 MB loaded (was 5.3 MB). On branch `jazda-campaign-overhaul`; **not yet merged to main** (the merge/push was blocked by a safety check and needs the owner to ask for it).

## Gates
| Gate | Status | Evidence |
|---|---|---|
| G0 Audit | ✅ | Branch `jazda-campaign-overhaul` from main 3984ce1. Inventory: one-file game (`index.html`), Three.js 0.160 bundled, renderers 3D / HD / Pixel, cities Warsaw, Rzeszów, Gdańsk, Wrocław, modes Race and Score Run, 5×3 skills, save v1, four Meshy skaters. Baseline screens (20 files, 0 errors) and perf in `evidence/baseline` |
| G1 Stability | ✅ | `tests/` harness: unit (19 tests), smoke (0 issues), screens, perf, leak, mech; v1 save fixture migration test |
| G2 Vertical slice | ✅ | C1-01 *Back on the Board* (Warsaw) playable start to finish with intro, briefing, scene, HUD, results; E2E scenario A |
| G3 Core gameplay | ✅ | Mission events from the real skater physics; fairness pass (no obstacle in a rail's lane right after it ends); rival AI aims for the best lane two away without cutting through trams and anticipates pedestrians; mech test unchanged (jump buffer, sketchy save, Late Catch) |
| G4 Campaign | ✅ | 6 chapters, 24 story missions + 6 local challenges + postgame = 31; validator clean; **mission bot cleared 31/31** (`evidence/missions-run.txt`); E2E D; intro, epilogue, credits roll, postgame |
| G5 Progression | ✅ | Reputation, mastery, three-branch skill tree with respec, signature boards, save v2 migration with backup; unit tests (reward once, replay cap, medal upgrade once, corrupted save repair); E2E A (no duplicate reward on replay, reload keeps progress) and B (legacy save) |
| G6 Visual rollout | ✅ | Łódź and Kraków (pixel, HD, 3D facades, skylines, 3D landmarks), markers in all three renderers (`evidence/markers-sheet.jpg`, `evidence/pixel`), every city/mode in E2E E and smoke (36 runs) |
| G7 UX/audio | ✅ | Main menu, map, briefing, story, HUD card, results, journal, skills, garage, options (assist), credits; E2E F (360/844/1920 widths, touch, keyboard, tab-blur pause, resize, audio unlock) |
| G8 Polish | ✅ | Bug log below; perf no regression; −26% draw calls in 3D; scorecard below |
| G9 Release | ⏳ | Authorized; main = d3807c9 pushed; live verification by the owner pending (github.io blocked from this workspace) |

## Commands and latest results (commit 568fd71 unless noted)
| Command | Result |
|---|---|
| `node --test tests/unit.mjs` | 19/19 pass |
| `node tests/missions.mjs 8793 --tries=4` (commit 49d8180; later commits changed CSS, a 3D material and tests only) | 31/31 missions completed; best medals: 11 gold, 12 silver, 8 bronze |
| `node tests/e2e.mjs 8793` | 9/9 scenarios pass (A–I) |
| `node tests/smoke.mjs 8793` (49d8180 + landmarks) | 0 issues across every screen control and 36 city × mode × renderer runs |
| `node tests/screens.mjs evidence/after 8793` | 11 screens, 6 cities × 2 renderers, 0 errors |
| `node tests/leak.mjs 8793` | textures 107–120, geometries 144–192 over 5 races: bounded |
| `node tests/perf.mjs 8793 3d warsaw` / `hd` | see Performance |

## Performance (same machine, viewport 1280×720, quality high, Warsaw race, 4 skaters)
Headless Chromium with SwiftShader: WebGL runs on the CPU, so absolute numbers are far slower than any real device. Use them only to compare.
| | 3D p50 / p95 ms | 3D draw calls | Triangles | HD p50 / p95 ms | Bytes loaded |
|---|---|---|---|---|---|
| Baseline (3984ce1) | 355.7 / 454.7 | 1188 | 499k | 66.9 / 87.9 | 5,272 KB |
| Release candidate | 335.0 / 422.1 | 883 | 499k | 68.9 / 103.6 | 5,329 KB (+57 KB campaign.js) |
Real-device frame rates (desktop GPU, phones) were **not measured**: owner check recommended.

## Visual quality scorecard (internal critique, 1–5)
| Area | Score | Evidence / note |
|---|---|---|
| Art cohesion | 4 | One palette and poster language across menus, markers, cities |
| Character readability | 4 | Owner's Meshy models; name tags; distinct silhouettes |
| City identity | 4 | Łódź mills/chimneys, Kraków towers/castle hill; skylines + 3D landmarks |
| Materials / lighting | 4 | Unchanged lighting; building boxes now lit by the sun (no visible change) |
| Camera / animations | 4 | Unchanged from the moves update |
| Input feedback | 4 | Checkpoint ✓/missed popups, stage banners, objective ticks |
| HUD / readability | 4 | Mission card under the score; position or time panel adapts |
| Menu craft | 4 | Poster-style menus, map, story scenes |
| Route / mission quality | 4 | Variety of 18 objective types; bot-verified thresholds |
| Accessibility / contrast | 4 | Keyboard, touch, text size, reduced motion, colourblind modes, assist, skippable scenes; screen readers untested |
| Performance perception | not rated | Cannot be judged without a real GPU |
| Completeness | 4 | All 24 + 7 missions, ending, postgame, journal |

## Bug log (this production)
| Sev | Issue | Status |
|---|---|---|
| P1 | Rail drop-off into a low obstacle 4 segments later (unavoidable at speed), e.g. Gdańsk | Fixed: fairness pass clears the rail's lane for 12 segments after it (no RNG change, other layouts identical) |
| P2 | AI never moved two lanes to dodge; walked into trams when it did | Fixed |
| P2 | Bot ignored targets two lanes away | Fixed (test tool) |
| P2 | Mission tracks had few rails/kickers by chance | Fixed: designated, evenly spaced rails/kickers |
| P2 | 3D checkpoint numbers invisible | Fixed: text on the banner faces |
| P2 | Main menu and Options overflowed at 360 px | Fixed |
| P3 | Hint toast can still be showing on the results screen if a run ends within 4.5 s | Open (cosmetic) |
| P3 | Story scenes show local characters as drawn busts; races use the crew as rivals | Known limitation |

## Scope notes for the owner
- Poznań does not exist in the current game, so no Poznań content was added.
- Language: menus and dialogue are English with Polish titles, subtitles of voice lines and Polish UI words, as before; no full Polish translation toggle was added.
- Board graphics show in 3D and the Garage only (HD/Pixel use pre-rendered sprite sheets).
- Rival AI improvements also apply to Quick Race rivals (they crash less), which makes legacy races slightly harder.
- Evidence screenshots are kept in the workspace, not committed, because GitHub Pages would publish them.
