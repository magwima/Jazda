# Asset manifest

Everything the game shows or plays, where it comes from and its licence. Add a row for every new asset.

| Asset | Source / author | Licence | Generated? | Where | Notes |
| --- | --- | --- | --- | --- | --- |
| All skaters, buildings, props, skylines, billboards, UI icons (pixel and HD) | Drawn in code in `index.html` (ART, RENDER, RENDER 3D) | Same as the game | Yes, procedural | `index.html` | Every shop, brand and sign is invented |
| 3D models (skaters, kiosks, trams, bollards, planters, lamps, trees) | Built from primitives in code | Same as the game | Yes, procedural | `index.html` (RENDER 3D) | Instanced street furniture is visual only, outside the riding lanes |
| Music and sound effects | Synthesised in code (Web Audio) | Same as the game | Yes, procedural | `index.html` (AUDIO) | No recorded or copied music |
| Three.js 0.160.0 (core + postprocessing, BufferGeometryUtils, RoundedBoxGeometry) | three.js authors | MIT (`vendor/three/LICENSE`) | No | `vendor/three/` | Bundled so 3D doesn't depend on a CDN; CDN copy used only when opened from disk |
| GLTFLoader, SkeletonUtils (three.js examples) | three.js authors | MIT | No | `vendor/three/examples/jsm/` | Load your own GLB models (docs/MODELS.md) |
| Barlow Semi Condensed | Jeremy Tribby | SIL Open Font Licence | No | Google Fonts | Display and body type; supports Polish diacritics |
| Pixelify Sans | Stefie Justprince | SIL Open Font Licence | No | Google Fonts | Kept for the pixel style |

Concept boards used for art direction (December 2026) are references only and are not shipped.
