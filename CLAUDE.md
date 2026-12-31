# Jazda! project guidance

You are collaborating on Jazda! Polish Streets, an original arcade street-skate game. Aim for polished, distinctive visual quality, not new features or a wholesale rewrite.

## Read first
- docs/ASSETS.md (every asset, its source and licence)
- docs/ART_BIBLE.md

## Non-negotiables
- Observe current code, build commands, renderer and assets before making assumptions.
- Preserve gameplay rules, collision, controls, score, race, difficulty, progress, customization and existing functionality.
- Keep both 3D and HD fallback usable. Never conceal errors.
- One approved stage at a time. Warsaw is the initial vertical slice.
- Use cohesive stylized Polish urban street culture: disciplined colors, readable shapes, warm practical lights, expressive skaters, authentic city cues and street-poster UI.
- Do not copy other games, unauthorized art, recordings, logos or music. Record asset licenses.
- No new dependencies, engine rewrites, major migrations, network data transfers, deletion of existing assets, credential access, commits, pushes or deployments without specific owner approval.
- Work on the designated feature branch. Preserve existing project files and instructions. Do not change secrets or access permissions.
- Prefer small reversible edits. Verify with project-appropriate tests, matched screenshots and performance metrics; note inability to test openly.
- Keep the owner informed at every gate; stop and report before the next stage.
- Report files changed, rationale, test commands/results, screenshots, measured performance, limitations and suggested next step. Do not claim tests passed without running them.

## Production brief (December 2026)
- The owner's master brief is **JAZDA_MASTER_PRODUCTION_PROMPT.md** (campaign *Street Signals*, gates G0–G9). Read it, then **PRODUCTION_STATUS.md**, then `git status` / `git log`, and continue from the first incomplete gate. The brief authorises autonomous work through every unblocked gate; merging to main, pushing and deploying still need the owner's explicit authorization for the exact commit.
- Design and art: GAME_DESIGN.md, ART_DIRECTION.md (with docs/ART_BIBLE.md), docs/ASSETS.md. Tests: TEST_PLAN.md. Changes: RELEASE_NOTES.md.
- Campaign data and rules are in `js/campaign.js` (pure JS, runs in Node). The game is `index.html`.

## Run and test
- Serve: `python3 -m http.server 8793` in the repo root, open http://localhost:8793/
- Unit + data validator: `node --test tests/unit.mjs`
- Browser tests need Playwright and a Chromium (`CHROME=/path/to/chromium`):
  `node tests/missions.mjs 8793` (bot clears every mission) · `node tests/e2e.mjs 8793` (scenarios A–I) · `node tests/smoke.mjs 8793` · `node tests/screens.mjs <outdir> 8793` · `node tests/perf.mjs 8793 3d warsaw [neon]` · `node tests/leak.mjs 8793` · `node tests/world.mjs 8793` (every World Tour track raced to the finish)

## World Tour (2.2.0)
- Brief: docs/URBAN_SKATING_BRIEF.md. Track data and validator: `js/tracks.js` (pure JS, runs in Node). Living docs: DEVELOPMENT_PROGRESS.md, TRACK_DESIGN_BIBLE.md, QUALITY_SCORECARD.md, BUG_TRACKER.md, PERFORMANCE_REPORT.md, NEXT_ACTIONS.md.
- The owner has given standing permission to merge, push and refresh the smudgeman.com/jazda copy for each milestone that passes all tests.
