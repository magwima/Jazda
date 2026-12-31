# Track design bible — World Tour

Source of truth for track data: `js/tracks.js` (validated by `validateTracks()` in unit tests).

## Rules every track follows
- **Length**: 3,300–3,400 segments, 2:15–2:40 at Easy pace with a bot (measured, tests/world.mjs). Roads are stretched to cover the race plus a 260-segment run-off.
- **Fair hazards**: every set piece clears random obstacles from its footprint. Crossings leave ≥ 2 s between vehicles and flash signals 1.2–1.6 s ahead (HUD warning too). Deck gaps are 6–12 segments, marked with yellow faces and an arc of stars showing the jump. Moving platforms never drop below 250 units.
- **Risk / reward**: decks carry stars, boost pads, boxes and rails; falling through a gap drops you to the street (slower, no crash unless you hit a slab edge). Forks give each side a different reward (rails vs pads vs stars).
- **Readability**: deck edges are lit lines in the track's accent colour; gap faces are hazard yellow; boxes glow pink; slicks are dark purple (oil) or blue (water).
- **Respect**: real places are evoked through architecture, colour, music feel and generic shop words; no brands, no stereotypes, no real people.

## The tracks
| # | Track | City | Time | Signature | Key set pieces |
|---|---|---|---|---|---|
| 01 | Warsaw Neon Rush (flagship) | Warsaw | Night (neon palette) | Timed tram crossings, rooftop shortcuts | 5 tram crossings, 2 rooftop terraces with gaps, scaffold over road works, 2 underpasses, 2 intersection jumps, viaduct finale |
| 02 | Kraków Royal Run | Kraków | Sunset | Branching streets, castle courtyard routes | 3 forks (one a courtyard), 2 ramparts, square zones, tram crossings |
| 03 | Gdańsk Baltic Blast | Gdańsk | Dawn | Moving platforms, dockside jumps | 4 dock platforms (moving pieces), container crossings, truck jumps, slicks |
| 04 | Wrocław River Riot | Wrocław | Day | Bridge shortcuts, technical grinds | 4 footbridges with rails, long rail lines, tram crossings |
| 05 | Brooklyn Block Party | Brooklyn | Sunset | Rhythm boost, elevated railway | 3 beat-pad sections (120 BPM song), 3 elevated-line decks, crowds |
| 06 | Atlanta Street Legends | Atlanta | Night | Trick boost chains | 3 trick zones (tricks fill boost), garage decks, a stage deck |
| 07 | Lagos Electric | Lagos | Day | Dynamic markets, moving obstacles | 3 market sections with carts and scooters, expressway decks, a fork, bus crossings |
| 08 | Johannesburg Gold Rush | Johannesburg | Sunset | Vertical descents, linked grinds | 3 steep descents with staggered rail chains, 3 overpass decks |

## Set-piece reference
`deck` {at, len, lane, h 400–950, inLen, outLen, gaps [[offset, length]], kind, stars, pads [offsets], box offset, rail [offset, length], osc {amp, per, ph}} ·
`crossing` {at, kind tram|bus|car|truck|container, period, dur, phase, dir} · `jump` {at, kind, period, dur} · `tunnel` {at, len, light} ·
`construction` {at, len, open [lane per chunk]} · `island` {at, len, left, right: rails|pads|stars} · `rails`, `pads`, `slick`, `rhythm`, `trickzone`, `movers`, `descent`, `crowd`, `zone`.
