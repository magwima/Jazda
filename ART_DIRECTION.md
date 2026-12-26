# ART DIRECTION | Jazda! Street Signals

The full visual rules live in **docs/ART_BIBLE.md** (palette, pillars, environment, characters, UI, motion, technical guardrails). This file records how the campaign update applies them and what is new.

## Tokens (unchanged, used everywhere)
Asphalt `#181922` · Paper `#E9DEC6` · Polish red `#E83A43` · Amber `#FFC445` · Teal `#549DAB`. CSS variables in `index.html` (`--ink`, `--concrete`, `--red`, `--tram`, `--cyan`). Type: Barlow Semi Condensed (italic, uppercase for display), Pixelify Sans for the pixel style. Both support Polish diacritics.

## Campaign readability language
| Element | Shape | Colour | Notes |
|---|---|---|---|
| Checkpoint arch (one lane) | Narrow arch over a lane, number on the banner | Teal, glows; green ✓ when hit, grey when missed | Lane is cleared of obstacles in front of it |
| Checkpoint arch (full street) | Start/finish-style arch, "CHECKPOINT n" | Teal → green | Tutorial and parade stages |
| Stage banner | Full arch, "ETAP n" | Amber | Ends a stage; Four Voices hands over the skater here |
| Route marker | Small red plate with a white arrow on a post | Red | Lane changes teach line choice |
| Event poster / memory poster | Paper poster on a post | Paper / amber | Bobbing, amber glow |
| Gold find | The city's collectible, high above a kicker | Amber glow | Reward for going up the ramp |
Colour is never the only cue: arches carry numbers and ✓, markers have distinct silhouettes, and the HUD card lists progress in text.

## Cities
Existing: Warsaw (Palace silhouette, trams, tenements, kiosks), Rzeszów (market square, hills), Gdańsk (brick gables, granaries, cranes, sea), Wrocław (gables, bridges, the river, gnomes).
New in this update:
- **Łódź:** brick mill halls with sawtooth roofs, glazed north lights and chimneys (`factory` building style, pixel + HD + 3D facade), brick-red palette, cream/red trams, industrial synth loop, paper-boat collectible (the city's name means "boat").
- **Kraków:** ochre, cream and green tenements and gables, a cobbled market-square zone and a river bridge, skyline of two unequal church towers and a castle on its hill, navy/white trams, folk-dance-tempo loop, dragon-badge collectible.
Both are original simplified impressions, not reproductions of specific buildings.

## UI screens
Main menu (Continue Campaign first), Explore Poland map (graphic outline, city nodes with chapter numbers, route line, mission list with medals), mission briefing (city art, objectives, medal targets, skater picker with spotlight star, assist toggle), story scenes (tilted paper portrait card + speech panel), mission HUD card (under the score, red edge, live progress), results (medal row, objective checklist, reward breakdown, unlocks), Journal (Story / Crew / Cities / Records), skill tree in three branches, Garage with deck preview, credits roll.

## Characters and boards
Four Meshy skater models (owner-supplied) drive 3D and the rendered 2D sheets. Signature decks are drawn in the palette: The Crown (black/cream crown, red diagonal, amber), The Star (cream/charcoal star, teal, yellow), The Wave (teal with cream waves, burnt red), Nightstar (burgundy/asphalt, coral star, cream lightning), plus the Street Signals festival deck.
Local characters in story scenes are drawn as cut-paper busts (angular face, simple hair block, one accent stripe) so they sit with the poster style without needing new models.

## Known art limitations
- HD and Pixel views use the pre-rendered sprite sheets, so board graphics only show in 3D and in the Garage.
- Local characters appear only in story scenes; race rivals are the crew themselves (friendly races).
- No 3D landmark models for Łódź and Kraków yet (their skylines carry the identity); Warsaw keeps its 3D Palace of Culture.
