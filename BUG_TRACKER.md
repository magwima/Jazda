# Bug tracker — World Tour

| ID | Status | Severity | Description | Fix / note |
|---|---|---|---|---|
| WT-1 | Fixed | High | Saves failed to load at startup (treated as corrupt) because the World Tour track table was read before it existed. | Moved the track-table constant next to the campaign one. Caught by e2e A and B. |
| WT-2 | Fixed | High | On ordinary (non-World Tour) tracks, a kicker jump could clear kiosks and columns, because a deck check ran on every track. | Deck rules now apply on World Tour tracks only. |
| WT-3 | Fixed | Medium | Keyboard menu order changed (arrow keys no longer reached Quick Race in two presses). | World Tour button placed after Quick Race. |
| WT-4 | Fixed | Medium | Crossing trams were drawn along the road instead of across it. | Removed the extra rotation. |
| WT-5 | Fixed | Low | Scooter riders in Lagos were drawn giant. | Scale multiplied, not replaced. |
| WT-6 | Fixed | Low | Deck shadows were drawn on the street below. | Shadow sits on the deck height. |
| WT-7 | Fixed | Low | World Tour wins added stars to Quick Race city keys. | World Tour stars are stored under their own keys. |
| WT-8 | Open (pre-existing) | Low | Campaign bot flake: L-LOD (Łódź posters, 1-minute limit) reaches 7/8 posters in full bot runs. **main 2.1.0 fails it the same way in a full run** (side-by-side run, same session); both pass it when run alone. Not caused by World Tour. | Bot steering near the 8th poster; tune the bot or the poster spacing. |
| WT-12 | Open (test) | Low | e2e A can fail "replay gives no duplicate reputation" when the bot earns a better medal on the replay (a medal upgrade legitimately adds reputation). Passed on rerun. | Make the check allow the medal-upgrade difference. |
| WT-9 | Open | Low | Beat pads use a 120 BPM clock that isn't phase-locked to the generated music. | Lock to Audio2's step clock. |
| WT-10 | Open | Low | HD fallback draws the tunnel ceiling low on hills; walls are flat colour. | Cosmetic. |
| WT-11 | Known | Info | Pre-existing: favicon 404 in some runs; lamp glows invisible in headless renders. | Unchanged from 2.1.0. |
