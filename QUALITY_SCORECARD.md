# Quality scorecard — World Tour

Scores 0–10, judged from screenshots, bot races and tests on this machine (headless Chromium, SwiftShader software GL).
Target from the brief: 9 per category, technical stability 10. **Not inflated: where a score is below target the reason is given.**
Nothing here was tested on a real GPU, phone, controller or by a human player.

Categories: **V** visual identity · **M** signature mechanic · **F** flow / routes · **H** hazard fairness · **R** readability · **S** technical stability · **C** cultural respect

| Track | V | M | F | H | R | S | C | Notes |
|---|---|---|---|---|---|---|---|---|
| 01 Warsaw Neon Rush | 7 | 8 | 7 | 7 | 7 | 9 | 9 | Neon palette, shop neon, rooftop terraces, tram crossings with signals and HUD warning. Tram model reads oddly side-on; deck art is code-built; trams (700 high) can only be avoided by lane and timing, not jumped. |
| 02 Kraków Royal Run | 6 | 6 | 7 | 8 | 7 | 9 | 9 | Forks work but the divider is a plain planter line; the "courtyard" side has no courtyard art yet. |
| 03 Gdańsk Baltic Blast | 6 | 8 | 7 | 7 | 7 | 9 | 9 | Moving dock platforms are the strongest new mechanic. Containers are boxes on a frame, no crane. |
| 04 Wrocław River Riot | 6 | 7 | 7 | 8 | 7 | 9 | 9 | Footbridges with rails read well; bridges are flat decks, not arched. |
| 05 Brooklyn Block Party | 5 | 7 | 7 | 8 | 7 | 9 | 8 | Elevated-line decks and crowds work; buildings come from the Polish kits (no brownstones/stoops yet — on the model list). Beat pads run at 120 BPM but aren't phase-locked to the audio. |
| 06 Atlanta Street Legends | 5 | 7 | 7 | 8 | 6 | 9 | 8 | Trick zones fill boost; parks are kickers and rails on the street, no park art yet. Night is dark. |
| 07 Lagos Electric | 5 | 7 | 6 | 7 | 7 | 9 | 8 | Market carts/scooters move and the AI predicts them; stalls are simple; buildings generic until the models arrive. |
| 08 Johannesburg Gold Rush | 5 | 7 | 7 | 8 | 7 | 9 | 8 | Descents add speed and chain rails; no jacarandas, mine headgear or skyline models yet. |

Stability is 9, not 10: every track finishes cleanly in 3D and HD with no page errors (tests/world.mjs), but the campaign bot misses one poster on L-LOD in full runs (pre-existing: main does the same, see BUG_TRACKER WT-8) and real-GPU / device testing hasn't been possible.

**What moves visuals to 8–9:** the owner's Meshy model sets (see NEXT_ACTIONS), a proper side-on tram, arched bridges and crane, and per-city props.
