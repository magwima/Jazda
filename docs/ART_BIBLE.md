# ART BIBLE | Jazda! Polish Streets

## North star
A stylized, fast, urban Polish arcade skate racer. Cel-shaded (or equivalent graphic, baked-shading look in HD) 3D with printed street-poster aesthetics, handcrafted props and expressive skaters. Original visual identity, not a copy of any existing franchise. The world should feel lived in without cluttering the playable corridor.

## Visual pillars
1. **Polish authenticity:** ordinary places matter: kiosk, tram shelter, tenements, socialist-era apartment blocks, corner shops, poster columns, road signs, mural details. Research city differences from licensed/authorized references; no copied logos or unauthorized art.
2. **Graphic clarity:** distinct silhouette and value contrast for player, obstacle, collectible, lane and rival; prioritize legibility at motion speed.
3. **Handcrafted energy:** crisp graphic shapes, subtle grain/halftone at suitable scale, asymmetric signage, skate-deck graphics and expressive poses. Avoid random noise or excessive patterns.
4. **Atmospheric depth:** controlled dusk, warm storefronts against cool city shadows, varied street-light falloff; occlusion/contact shadows where performance allows. Avoid pervasive bloom and excessive haze.
5. **Coherence:** one design system across world, characters, menus and HUD; not every object needs a unique shader.

## Palette
| Token | Hex | Role |
|---|---|---|
| Asphalt | #181922 | UI base, dark signage, shadow accent |
| Paper | #E9DEC6 | Text panels, warm neutral, poster stock |
| Polish red | #E83A43 | Primary actions, selected highlights (not only color) |
| Amber | #FFC445 | Collectibles and rewards |
| Teal | #549DAB | Boost, cool light, secondary accent |

Use environment-specific natural shades between tokens. Test light text against dark surfaces and dark text on cream; meet readable contrast. Do not use color alone as the hazard/selected signal. Prefer a bold condensed display face and a legible sans for body/HUD, both properly licensed and with Polish diacritics (ą ć ę ł ń ó ś ź ż). The existing pixel logo may evolve but preserve the name and Polish identity.

## Environment design
- Keep the racing plane, lane spacing, collision shapes and obstacle timing consistent with existing mechanics.
- Create a reusable modular kit: apartment facades, varied roofs and windows, kiosk, tram stop, poster column, barriers, benches, planters, curb, drain, streetlight, bollard, utility box.
- Distribute facade variations by deterministic seed; break repeating patterns using silhouettes, depth, materials and sign clusters. Keep objects outside gameplay bounds unless they are actual hazards.
- Roads: grounded asphalt/cobblestone materials, curbs, track/groove details only where applicable, clear lane treatment. Restrained roughness and reflection cues. Puddles and snow are visual unless gameplay explicitly uses them.
- Use Warsaw as the first showcase: recognizable distant skyline and tram/tenement cues where appropriate, not a claim of exact street geography. Keep architecture specific to each other existing city after the prototype passes.
- Lighting: strong, directional key light by time of day, gentle ambient fill, local practical light pools, distance fog only if it preserves visibility. Use baked or fake contact shadows if needed in fallback; do not require costly full-scene post effects.

## Characters
- Four existing characters: Stary, Stara, Kuba, Ola. Preserve names, existing identity, abilities and equipment compatibility.
- Use shape language to distinguish them from rear view: silhouette, jacket/cap/hair, palette accent and skateboard graphic. Do not rely solely on front-facing portraits or color.
- Avoid identical limb poses; emphasize bent knees, grounded feet and weight shift. Ensure board tracks visually under feet; animate lean, push, jump, flip, grab, grind/manual, crash/recovery and win only when supported by existing state.
- Make one polished model first and reuse compatible rigging/shading; preserve collision/animation event timing. Ensure HD sprites/procedural render remain stylistically compatible.

## UI direction
- Main menu: character/urban scene as hero art, JAZDA! headline, red primary Play, compact navigation, relevant status only.
- Character selection: larger preview and clear character choice; no empty oversized cards.
- City selection: distinctive preview image, city name, concise gameplay-relevant information.
- Race setup: quick mode/time/weather selections and Start primary, clear controls and readable settings.
- HUD: position and race progress top; score/combo prominent without obstructing the road; speed and boost grouped; hidden-item status compact. Distinguish score-run and race UI where necessary.
- Pause/results: legible summary, retry/continue/back and rewards. Accessible contrast, keyboard focus, touch targets, responsive layout and reduced-motion option.
- Use street-poster shapes, subtle print texture, disciplined spacing, not web dashboard glassmorphism. No decorative badges or redundant labels.

## Motion / polish
- Speed: slight camera FOV/trailing effect with reduced-motion fallback and capped intensity. Preserve player visibility.
- Landing: brief dust/contact cue and subtle squash/weight shift. Grind: restrained sparks. Pickup: clear short burst. Boost: teal motion cue. Collision: precise feedback, no overwhelming camera shake. Win: unique pose and results transition.
- Effects are pooled/capped and disabled or simplified in low quality. Keep hitboxes and physics independent.
- Respect user audio settings; no new music unless owner provides authorized assets or uses an approved original music generation workflow. No external song copying.

## Technical and asset guardrails
- Inspect actual engine and existing systems before choosing shader approaches. Do not introduce a second engine or unnecessary build pipeline without approval.
- Share art tokens, material definitions and asset lookups; use instancing/batching, mipmaps, atlases, practical textures and LODs where appropriate.
- Prefer efficient visual choices: 512-1024px reusable textures where suitable, appropriate mesh detail and compression after testing. No arbitrary exact polygon quota without runtime evidence.
- Keep fallback first-class: compatible palette, perspective, asset silhouettes, HUD, local shadows and weather cues.
- Record baseline and after metrics with identical conditions, including 3D initialization errors, FPS/frame time, memory where measurable, loading time and asset sizes. Maintain sensible budgets based on measurement.
- Track assets and licenses; original art board references are design targets, not source meshes.
