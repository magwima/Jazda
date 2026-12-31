# Performance report — World Tour

**Environment:** headless Chromium with SwiftShader (software WebGL on the CPU) in a cloud sandbox. These numbers are far slower than any real GPU and are only good for *comparing* runs. The brief's 60 FPS target on documented hardware **could not be measured here**; it needs the owner's devices.

Command: `node tests/perf.mjs <port> <gfx> <city> [worldTrack]` — 240 rendered frames of a 4-skater race, quality High.

| Run | p50 ms | p95 ms | Draw calls | Triangles | JS heap |
|---|---|---|---|---|---|
| main 2.1.0, Quick Race Warsaw 3D (baseline, same session) | 391.6 | 540 | 645 | 762k | 30 MB |
| this branch, Quick Race Warsaw 3D | 399.3 | 510 | 646 | 762k | 31 MB |
| Warsaw Neon Rush 3D (from segment 400) | 386.9 | 504 | 726 | 837k | 36 MB |
| Brooklyn Block Party 3D | 346.8 | 406 | 762 | 869k | 35 MB |
| Lagos Electric 3D | 309.1 | 365 | 872 | 758k | 60 MB |
| Warsaw Neon Rush HD (2.5D canvas) | 94.4 | 112 | – | – | 38 MB |

Findings
- Quick Race is unchanged within noise (same draw calls and triangles as main).
- World Tour adds 80–230 draw calls (decks, crowds, stalls, signs) and up to ~110k triangles; frame time stays in the same band as Quick Race on this renderer.
- Lagos uses the most draw calls (market stalls are separate meshes) — first candidate for instancing if a real-device run shows a problem.
- Download size is unchanged (no new asset files; all new art is generated in code). 9.4 MB loaded.
- Memory stays bounded in the long-run test (e2e H, 16 simulated minutes).
