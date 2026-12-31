# Development progress — World Tour (Urban Skating brief)

Brief: `docs/URBAN_SKATING_BRIEF.md` (owner's *Claude Code Urban Skating Master Prompt*, Dec 2026).
Branch: `world-tour` (from main d23c61d, release 2.1.0).

## Owner decisions (asked up front)
- Publish every milestone that passes all tests (merge to main, push magwima/Jazda, refresh smudgeman.com/jazda).
- World tracks live in a separate **World Tour** mode; the Polish campaign and Quick Race are unchanged.
- The owner makes 3D models from a list (sent); code-built art fills the gaps meanwhile.
- The track engine may be extended (forks, shortcuts, raised sections), keeping races, missions and saves working.

## Baseline (2.1.0, before this work)
- Unit 19/19, e2e A–I 9/9, mission bot clears every mission.
- Perf, SwiftShader software GL (not a real GPU), Warsaw 3D: p50 362.8 ms/frame, 646 draw calls, 762k triangles.

## Milestone 1 — World Tour 2.2.0 (this branch)
Engine
- **Decks**: raised lanes (rooftops, viaducts, elevated rail, expressways, scaffolds, footbridges, ramparts, garages, stages, dock platforms). Smooth ramps up and down, gaps to jump, open space underneath, edge collisions only at the slab face, head-bonk underneath, deck-top items, pads, rails and boxes. Moving platforms (every piece after a gap rides up and down on its own beat).
- **Timed crossings**: trams, buses, cars, trucks, straddle-carried containers sweep across the road on a timer; signals flash 1.2–1.6 s before; HUD warning; AI predicts them.
- **Intersection jumps**: kickers in every lane with cross traffic underneath.
- **Tunnels**, **construction zones**, **forks** (planted divider, different reward per side), **oil/water slicks**, **beat pads** (Brooklyn rhythm), **trick zones** (tricks fill boost, Atlanta), **market movers** (carts and scooters, Lagos), **descents** (gravity speed, Johannesburg), **crowds**, **neon signs**.
- **Power-ups** from respawning boxes: Turbo, Shield, Homing Spray, Shockwave, Freeze Pulse, Grind Magnet, Trick ×2, Oil Slick, EMP. Position-weighted (leaders get defensive items, the back of the pack gets catch-up items). Non-graphic: spin-outs, slowdowns, wobbles. New *Use power-up* key (E / Q, remappable) and touch button.
- AI: lane scoring for crossings, movers, deck edges; prefers shortcuts and boxes by skill; jumps deck gaps; uses items when useful.
Content
- 8 authored tracks in `js/tracks.js` with a data validator (lengths, fairness of gaps and crossings, overlapping set pieces).
- 4 new World Tour cities: Brooklyn, Atlanta, Lagos, Johannesburg (palettes, skylines, building mixes, shop words, adverts, music).
Presentation
- World Tour screen (track cards, medals, PBs, unlock chain), track title card, results with medal and personal best, HUD item slot, active-effect chips, crossing warning, neon palette for Warsaw Neon Rush.

## Status
See QUALITY_SCORECARD.md (honest scores), BUG_TRACKER.md, PERFORMANCE_REPORT.md, NEXT_ACTIONS.md.

## Test results for the 2.2.0 milestone (final build, this session)
- Unit + validators: 24/24.
- tests/world.mjs: 8/8 tracks finish (3D and HD), 137–156 s races, power-ups, crossings, decks, saved results.
- e2e: 9/9 (A, B, F, I after the load-order fix; C, D, E, G, H on the final build).
- Smoke (every Quick Race city × mode × view, all screens, resizes, attract run): 0 issues.
- Mission bot: 30/31, the miss (L-LOD) is identical on main in a side-by-side full run (pre-existing flake).
- Perf: see PERFORMANCE_REPORT.md.
