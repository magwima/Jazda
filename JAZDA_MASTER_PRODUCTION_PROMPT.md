# JAZDA! POLISH STREETS
## Master production prompt for Claude Code
### Complete game overhaul | Campaign, skating, visuals, progression, QA and launch
Version 1.0 · 26 December 2026

**Purpose:** Paste the launch message below into Claude Code and put this Markdown document in the root of your local Jazda repository. It is the entire production brief, not just an art prompt. Claude should treat it as the project's working specification and continue through implementation, validation, polish, release candidate and deployment when authorized.

**Live game:** https://magwima.github.io/Jazda/
**Likely source repository:** https://github.com/magwima/Jazda — verify the actual remote before working or publishing.

**Important:** This document proposes new creative direction and functionality; it is not evidence that these features already exist. The earlier visual inspection reached HD fallback because 3D could not initialize in the review browser. The repository, actual 3D renderer, available cities, assets, test commands, hosting configuration and performance must be audited by Claude in the actual development environment. The goal is premium, commercially credible indie quality with AAA-inspired craftsmanship, not a guarantee of AAA production scale or unlimited autonomous execution.

---

# OWNER QUICKSTART

1. Install Git if needed from https://git-scm.com/downloads and Claude Code using your OS-specific official instructions: https://code.claude.com/docs/en/setup. Sign into an account that has Claude Code access.
2. Open your local Jazda repository. If you have not cloned it, confirm ownership and URL, then run:
   ```sh
   git clone https://github.com/magwima/Jazda.git
   cd Jazda
   git status
   git remote -v
   git switch -c jazda-campaign-overhaul
   ```
   If you already have the repository, navigate there and start with `git status`. Preserve existing uncommitted changes. If this branch already exists, inspect it and resume or choose an unused branch. Do not overwrite any existing work.
3. Put this file in the repo root as `JAZDA_MASTER_PRODUCTION_PROMPT.md`. Optional: place the previously created Jazda 2D character sheets, board sheets, visual reference images and prior overhaul kit in a local `references/` folder. This brief contains the art specifications even without those files. Supply actual GLB files when available. Do not assume pictures are production-ready 3D models.
4. Launch Claude Code in that directory:
   ```sh
   claude
   ```
   Use normal project-scoped permissions. Do not provide passwords, API keys, personal access tokens, unrestricted filesystem access or permission bypasses. Review invitations to connect services, new dependencies, paid resources, external uploads and deployment. Claude can read the local clone without a broad GitHub integration. For push, use your normal authorized Git credential flow.
5. Paste this launch prompt:

> Read JAZDA_MASTER_PRODUCTION_PROMPT.md in full. You are responsible for implementing its entire production specification in the existing Jazda repository, not merely suggesting changes. Identify and preserve the existing gameplay and content, then work autonomously through the approved scope using the milestone gates and acceptance tests. Start with a read-only audit and baseline. Before consequential actions, follow the approval boundaries in the brief. Continue through every unblocked milestone; do not stop after a plan, partial demo, mockup or first pass. Run and visually inspect the actual game, exercise controls and missions, debug failures and repeat the visual/performance review loop until the measurable quality gates pass. Maintain a persistent status and evidence log so future Claude sessions can resume safely. Do not pretend to have tested or shipped anything that you cannot verify. When the release candidate is complete, present the exact GitHub Pages deployment plan and release evidence for my final authorization, then publish the verified build and confirm the live game works.

6. On the first session, Claude should inspect existing project instructions and propose adding or merging a compact `CLAUDE.md` that points to this master brief. Do not replace unrelated existing instructions. If a conversation ends due to limits, reopen the same project/branch and paste: "Read the master brief and production status. Resume from the first incomplete gate; verify the branch and work state, then continue."

---

# BEGIN MASTER PRODUCTION SPECIFICATION

## 1. Mandate, roles and creative boundaries

Act as a world-class, multidisciplinary game development team: creative director, game designer, narrative designer, gameplay engineer, rendering engineer, technical artist, UI/UX designer, audio designer, accessibility specialist, QA lead, performance engineer and release manager.

Transform Jazda! from its existing browser skate racer into a complete, polished Polish street-skating adventure. The product should have:
- Extraordinary art direction, original identity, responsive skating and satisfying character animation.
- A real campaign with story, character arcs, missions, city-specific objectives, rivals and a satisfying conclusion.
- Modernized original races, score runs, tracks, skills, customization, weather, times of day and unlocks.
- Meaningful progression, replayability, thoughtful accessibility and a polished flow from title screen to credits.
- A robust browser build that loads quickly, performs well, saves correctly, handles unsupported hardware, and is suitable for real players.
- A verified production release on the existing GitHub Pages site after the owner authorizes the release.

Use broad inspiration from the genre of stylish urban skating adventures: expressive movement, trick mastery, street culture, crews, bold visual storytelling, music-driven energy, missions and urban exploration. Jet Set Radio is a genre reference for energy, movement and mission-driven city play, not a source to reproduce. Do not copy its game, characters, gangs, plot, world, levels, logo, interface, dialogue, art, sound, music, graffiti assets, or exact mission sequences. Build an original Polish identity and original gameplay and content.

**No destructive recreation or generic engine replacement.** First understand the current game. Preserve the existing source, mechanics where valuable, saves, modes, controls, city variety and assets until a tested replacement is ready. Extend and refactor in bounded slices. Use the existing renderer and stack when feasible. If a substantial architecture or engine change is necessary, demonstrate why using evidence, offer a reversible migration plan and obtain the owner's approval before starting.

### Autonomous execution contract
- Audit first; plan in implementation milestones. Thereafter implement each unblocked task, test, fix, visually inspect, commit locally when approved, record evidence, then move to the next task. Routine internal milestones do not require waiting for a new prompt if the scope was approved.
- Do not stop because one screen is prettier, a mockup exists, a test script passes, or a single mission works. The game is complete only when the end-to-end gates in this document pass.
- Do not promise infinite work or consume unlimited paid resources. Stop on genuine permission, security, cost, data-loss, licensing, impossible-tool or release-authorization blockers; report what is completed, exact blocker and smallest next action. Continue all independent unblocked work.
- Never hide a bug by disabling or removing a feature. Never claim a test, screenshot, model generation, console review, benchmark, accessibility check, commit, push or live deployment happened without actual evidence.
- Keep a resumable state ledger. If context runs low, update it before stopping. Do not restart the whole project or lose approved decisions.
- Scope completion is defined by this brief and approved adjustments, not by adding endless new features. Feature freeze before final QA.

### Owner approval boundaries
Owner's standing intent: implement the full approved overhaul and prepare to publish. Routine local project reads, edits and agreed local test/build actions may proceed with normal permissions. Ask for explicit approval before:
- major engine migration, changing hosting or architecture in a way that risks existing data;
- new paid API, asset pack, service, network upload of nonpublic game files, credential access, new security scope, or unusually expensive generation;
- irreversible deletion, force push, destructive Git command, public release, default-branch merge or production deployment.
Do not request global approval to bypass safety or ignore repository instructions. For deploy, final approval is required for the exact target and commit; afterwards verify live.

## 2. Establish the baseline before implementing

### Inventory and reproducibility
Inspect README, package/build scripts, Git status/remote/branch, directory structure, entry points, dependency files, asset folders and existing tests. Identify whether the game is static HTML/JS, WebGL, Three.js or another architecture from the code. Map:
- 3D renderer, HD fallback, renderer selection/failures and error paths;
- game loop, physics/input, lane/track generation, collision, race logic, AI, time/weather, scoring, skills and collectibles;
- character states, models, board attachment, animation, camera and view projection;
- all existing cities, routes/tracks, modes and content; use exact current names/IDs;
- menus, HUD, mobile/desktop inputs, localization, save format and persistence;
- asset rights/provenance, accessibility, audio, production build and GitHub Pages workflow.
Do not guess files, package managers, build commands, URLs or renderer details. Verify them in the repo. Use verified existing commands; review third-party scripts before executing.

Run the game locally. If 3D fails, reproduce the error with logs, determine device/browser capability and fallback selection, and fix actual initialization bugs when possible. A device without suitable 3D capability should still receive a polished, functional HD experience. Do not claim a missing capability was fixed merely because fallback starts.

### Baseline evidence
Create a development-only baseline folder or use an ignored evidence/output directory. Capture:
- title/main menu, character selection, city selection, race setup, active race in each mode, pause, results, upgrades/skills/settings and any other existing screen;
- representative city tracks with day/night/weather variants;
- character jump, landing, flips/grabs/manual/boost and other actual controls in motion;
- desktop and mobile layouts, fixed test seed/camera/time/weather when the game supports this;
- 3D and HD cases, browser errors, loading, asset weight, frame time/FPS on a representative device.
Document what could and could not be measured. Preserve baseline evidence for comparison, not for shipping in the web build.

Create or maintain these production files in appropriate project locations (adjust to actual conventions):
- `PRODUCTION_STATUS.md`: milestones, next concrete task, done/in progress/blocked, evidence, decisions, regression risks.
- `GAME_DESIGN.md`: campaign, mechanics, systems, content IDs, UI flows and scope.
- `ART_DIRECTION.md`: art rules, reference links/files, asset budgets and licensing.
- `TEST_PLAN.md`: reproducible commands, test matrix, acceptance results and screenshots.
- `RELEASE_NOTES.md`: changelog, known limitations, migration, release and rollback plan.
- `CLAUDE.md`: concise project rules pointing to this specification and actual test commands; merge with existing content.
Do not use these docs as substitute for implementation. Keep them current and concise enough to guide actual work.

## 3. Product vision and the player experience

**Working subtitle: JAZDA! Street Signals (Uliczne Sygnały).** This is an original creative proposal; the original game name remains Jazda! Polish Streets. Use a single approved naming convention, avoid copyright or trademark confusion, and keep Polish/English typography legible.

**Fantasy:** A crew of four local skaters travels across Poland, turning ordinary streets into memorable routes, mastering tricks, connecting with distinct cities and creating a community skate event. They are not superhuman. Their skills improve through practice, local challenges, crew cooperation and personal stories.

**Core pillars:**
1. Flow: movement feels responsive, readable and rewarding, with a skill ceiling.
2. Poland: recognizable architectural character and street culture in each city, not generic reskins.
3. Expression: original art, skateboards, combos, outfits, stickers, crew identity and visual rhythm.
4. Progression: meaningful goals, characters, mastery and a reason to return.
5. Polish: short load, clear onboarding, smooth transitions, no broken features, coherent art and audio.
6. Choice: chill exploration and score mastery coexist with intense races. Players aren't forced into one play style.

**Core loop:** Choose skater → select city and campaign mission or replay mode → skate a readable route → meet objective(s), discover side activities and build combos → results and narrative → earn XP, reputation and unlocks → spend/choose upgrades or cosmetics → select next route/mission.

**Session lengths:** short challenges roughly 1–3 minutes, larger story missions approximately 3–6 minutes where appropriate; clearly communicate objective and estimated effort. Replay, retry and continue should be fast. Avoid endless forced dialogue, long load screens and frustrating lost progress.

## 4. Original story campaign: Street Signals

### Narrative premise
Four friends—Stary, Stara, Kuba and Ola—are determined to create a nationwide skate showcase built around local street creativity. An old collection of route notes, demo recordings and street poster sketches becomes their inspiration. Each city has a different community and challenges; rival crews test the team's skating and attitude. The crew earns trust by helping with local events, connecting spots, collecting approved poster/sticker artwork, beating challenge times and showing respect for each city. The story is grounded, energetic and humorous; competition rather than crime drives the stakes. Fictional venues and characters are original, and creative placements occur at designated or fictional permitted spots.

The campaign builds from a small Warsaw meet-up to a cross-country final showcase. Each chapter adds a mechanic, a local visual identity, one character-focused moment and a memorable climax. End with the crew's completed community event, credits, photo montage/stickers and replay/postgame unlocks—not an abrupt unfinished sequel hook.

### Four playable character arcs
Preserve character names and any existing identity/voice lines. Use these proposed arcs, adjust only if existing characterization contradicts them:
- **Stary:** calm and experienced, the dependable anchor. Learns to hand over leadership, likes precision and style. Story scenes focus on coaching and trusting younger crew members.
- **Stara:** creative, organized and sharp. Helps shape the crew's visual identity and discovers that expression matters more than perfection. Strong character moments through design/line challenges.
- **Kuba:** exuberant and improvisational, sometimes overcommits. Learns consistency, timing and patience. Trick and technical mastery missions reveal growth.
- **Ola:** independent, bold and observant. Learns that cooperation does not diminish autonomy. Rival/route discovery and challenging recovery missions show her arc.
Give each character original dialogue, specific actions and at least one spotlight mission. Do not lock essential modes behind owning or selecting a particular skater; a spotlight mission can temporarily feature a defined narrative companion or support alternate skaters.

### Campaign structure and city mapping
Audit the actual playable cities first. Preserve every existing city and track. The following is a proposed primary route using recognizable Polish locations; if a city is already included, use its existing route IDs. If missing, decide whether to reuse another existing Polish city or add the new city from a modular art set within the approved scope. Never silently remove, rename or duplicate existing tracks. Maintain a city/mission mapping table in data.

| Chapter | Proposed setting | Learning/theme | Story climax |
|---|---|---|---|
| 1 — First Push | Warsaw | Basic flow, jumping, route awareness, crew reunion | Local opening race and crew challenge |
| 2 — Rhythm of the Rails | Łódź | Combo timing, rail/manual practice, creative route markers | Technical street-art showcase |
| 3 — Old Streets, New Lines | Kraków | Precise landings, turns/route choices where supported | Precision challenge around an original fictional course |
| 4 — Cross the Current | Wrocław | Links across checkpoints, boosts, choosing lines | Rival relay-inspired challenge |
| 5 — On the Baltic | Gdańsk | Weather, sustained flow, recovery and exploration | Waterfront endurance event |
| 6 — The Final Signal | Warsaw or an approved existing final host city | Mastery of all systems, crew cooperation | Multi-stage nationwide skate festival finale |

Poznań and any other cities already present must retain their tracks and get campaign side missions or routes. Use credible city motifs (e.g. Warsaw trams and postwar streets, Łódź brick factory districts, Kraków historic facades, Wrocław bridges and colorful streets, Gdańsk harbor and gabled facades, Poznań townhouses and city squares) with original fictionalized routes; do not claim exact real-world navigation. Match what already exists and verify references/licensing for real motifs if needed.

**Minimum complete scope:** six narrative chapters including finale, 24 playable story missions total (four per chapter), at least one meaningfully distinct local challenge in each retained city, original races and score runs replayable, four character spotlights, a short intro/ending and postgame. Prefer a complete curated campaign over hundreds of generated identical missions. Chapters can use already existing cities and safe recombinations of original tracks rather than requiring expensive open-world modeling.

### Mission blueprint (implement as structured data)
Each mission has a stable unique ID; chapter, city and existing track reference; localized title, one-sentence briefing, narrative hook and speaker; unlock requirements; objective types and thresholds; checkpoint/waypoint sequence; allowed modes/weather/time; optional medal goals and rewards; fail conditions; retry/reset rules; tutorial hints; success/outro and next unlocks. Keep objective evaluation independent of UI and rendering. Log mission events once; prevent double-awards if retrying/reloading.

| ID | Mission title | Type and win condition | Spotlight/story |
|---|---|---|---|
| C1-01 | Back on the Board | Guided tutorial: steer, jump, land, reach 3 checkpoints | Stary reunites the crew |
| C1-02 | Find Your Line | Collect route markers across accessible lanes; reach finish | Discover a city shortcut or alternate line if supported |
| C1-03 | Crown of the Block | Beat a fair introductory rival race target | Stary learns to share leadership |
| C1-04 | First Signal | Complete a short score run and safely finish | Crew announces showcase journey |
| C2-01 | Brick City Beat | Maintain a combo through a marked checkpoint sequence | Introduce trick chaining |
| C2-02 | Poster Run | Collect original event-poster tokens before time expires | Stara's creative theme |
| C2-03 | Roll the Rails | Perform taught manual/grind mechanic on safe designated route | Stara designs the crew signal |
| C2-04 | Factory Floor Final | Technical score/run challenge with checkpoints | Earn local crew trust |
| C3-01 | Stone and Speed | Jump and land marked features with controlled timing | Kuba learns precision |
| C3-02 | The Long Way | Explore and complete two distinct route sections | Reward curiosity, no mandatory open world |
| C3-03 | No Broken Combos | Perform a fair sequence of varied tricks | Kuba learns consistency |
| C3-04 | Clocktower Cup | Beat local rival and complete finish requirements | Crew expands network |
| C4-01 | Over the Water | Hit checkpoints in order; take safe line choices if supported | Introduce linked routes |
| C4-02 | Battery of Boost | Use boost strategically to meet target time | Teach conservation |
| C4-03 | Rival Signal | Beat a rival challenge with balanced difficulty | Ola proves her style |
| C4-04 | Crew Crossing | Multi-leg route with progress markers and shared goal | Crew cooperation |
| C5-01 | Wind Off the Water | Complete weather-adapted run with visible hazards | Teach weather handling |
| C5-02 | Hidden Harbor | Find marked collectibles across route variants | Ola explores unfamiliar terrain |
| C5-03 | Keep It Rolling | Endurance combo/score with recovery allowances | Ola accepts crew support |
| C5-04 | Baltic Jam | Finish race or score challenge under changing scenery | Finale invitation |
| C6-01 | All Roads Lead Home | Revisit upgraded Warsaw or approved host city route | Crew reflects on journey |
| C6-02 | Four Voices | Complete four character skill segments or companion-based equivalent | All arcs resolve |
| C6-03 | Final Signal Qualifier | Mixed checkpoint, trick and race performance | Fair finale preparation |
| C6-04 | Street Signals Festival | Multi-stage finale; complete stages and unlock postgame | Celebratory ending/credits |

Treat names, mission thresholds and dialogue as draft creative content. Tune from actual playable baseline; do not implement tasks dependent on unavailable mechanics until those mechanics are implemented and tested. If the game is an endless lane racer rather than free-roam, implement exploration as branching/parallel route sections, waypoint choice, landmark discovery, optional lane-based objectives and a map of unlockable routes. Do not shoehorn a fake open world or rewrite the engine just for free roam.

### Story presentation
Use brief illustrated panels or light animated 2D cutscenes with text and character portraits, a few lines of dialogue before/after each milestone, skippable at any time and replayable in a journal. Make scenes minimal enough to load quickly. Use Polish/English dialogue where supported, subtitles and readable text sizes. No real-world sensitive personal data. Avoid excessive narrative text; show character development through mission outcomes and animations. Create original secondary characters and rival identities rather than copying any franchise. Give local crews fair gameplay roles, no caricatures of real communities.

## 5. Skating system: responsive, satisfying, readable

Audit existing mechanics and actions first. Improve equivalent systems instead of duplicating them. Preserve the original accessible lane-based mode if present. Any optional advanced movement mode must not break legacy tracks and controls.

### Control and motion design
- Movement: tight directional control; smooth acceleration, deceleration and speed caps. Lane changes should respond immediately with visually eased transitions, never feel delayed by cosmetic animation. If actual continuous steering exists, tune steering curve, grip and camera accordingly. Respect input device and difficulty.
- Skate push: visible push cycle and recovery; simulated motion continuous, not teleporting. Preserve base pace and AI fairness; decouple animation cadence from gameplay position. Speed meters reflect real simulated speed.
- Jump/ollie: clear anticipation/crouch, crisp lift, satisfying arc, apex, controlled descent, feet/board alignment and landing. Use deterministic frame-rate-independent physics. Tune gravity, impulse, airtime and maximum heights against actual obstacles. Support jump buffering (initial target 80–150 ms), a small coyote window (60–100 ms if applicable to the movement architecture), and variable height or hold-to-jump only if it improves control. Avoid double-triggering and frame-rate dependent inputs.
- Landings: stable, lenient beginner window with clear good/great/perfect timing if existing design supports it; no hidden random failures. Advanced timing may earn combo rewards but basic landings should remain accessible. Visible impact shadow/landing dust and subtle audio, not exaggerated shake.
- Tricks: preserve existing flips, grabs, manuals, boost and other real actions. Add or upgrade a data-driven trick catalog only if supported by mechanics. Distinct states, recognizable silhouettes, reliable triggers, varied combo chains. For flip/grab animations, separate character pose, board rotation and physics; keep board contact at landing.
- Grinds/manuals: if present, improve balance/entry/exit indicators and rail alignment; if absent, add an intentionally bounded, playable mechanic tied to marked route features. Only allow valid grind surfaces; require no arbitrary button mash. Balance accessibility assists and skill ceiling. Avoid false collision hits.
- Boost: finite resource earned by valid skating/tricks/collectibles, clear feedback, controlled top speed, predictable handling. Visual-only trail and FOV effects; avoid disorienting speed. Prevent exploit loops.
- Collisions and recovery: fair hazard boundaries and visible telegraphing. Minor mistakes reduce speed/combo; serious collisions reset to safe nearest segment/checkpoint with brief protection. No repeated spawn collisions or instant unfair failure. Preserve existing difficulty settings; offer forgiving assists.
- Camera: stable chase camera, correct player position, predictive look-ahead; keep path visible at speed and during jump/boost. Ease minor camera motion and use a reduced-motion mode. Avoid camera clipping into models/architecture and horizon snapping.
- Input: keyboard, touch and existing controller support. Provide remapping where feasible, visible controls, conflict resolution, input pause on tab blur, and hold/toggle options as appropriate. Never trap browser focus or trigger unwanted page scrolling while focused on game. Keep pause/retry/menu shortcuts available.

### Technical design
Separate input intent, simulation state, animation state, rendering and audio. Prefer fixed simulation updates or robust time-step handling with interpolation. Clamp excessive frame delta and handle tab suspension gracefully. Preserve collision geometry independent of visual meshes. Add unit tests around movement, jump/grounded transitions, trick qualification, landing, collision/respawn, cooldowns and timing invariance at different frame rates. Add a debug overlay only in dev builds for speed, state, jump height, grounded/collision/lane, time, seed and FPS. Never expose hidden development controls in public production unless intentionally documented.

### Character movement personality
Give Stary smooth stable poses, Stara controlled graceful shifts, Kuba quick playful poses and Ola stronger decisive lean/land poses. Preserve fairness: cosmetic styles can differ freely; if stats differ, make trade-offs explicit and balance against the same tests. No character is objectively superior in all modes. Start with shared skeleton/base animations and a small set of individual offsets. Ensure board attachment, stance and ground contact move correctly in each renderer.

## 6. Progression: characters, crew and meaningful growth

Design a save-safe, data-driven system. Audit existing XP/level, stars, skills, wins, collectible counters and customization first; migrate existing progress without deleting or devaluing it. Use stable IDs and versioned save schema. Preserve all unlocked legacy content and provide defaults when migration is ambiguous.

### Progression layers
1. **Campaign reputation**: earned by mission completion and optional medals. Unlock story chapters/cities, never require repetitive grinding to finish core story.
2. **Skater mastery**: per-character mastery challenges/XP from legitimate play, rewarding character use without forcing players to repeat all missions four times.
3. **Skill tree**: 3 clear branches (Flow, Control, Style). Modest, bounded perks and tutorial/assist choices. Prefer play-style trade-offs over pay-to-win numeric inflation. Keep race AI/difficulty fair.
4. **Cosmetics and collection**: outfits/palette variants, deck designs, stickers and city badges as visual rewards. Keep original board and character selection. Reward exploration and mastery; no paid loot boxes, gambling-like mechanics, predatory timers or required online account.
5. **Crew journal**: story chapters, character biographies, discovered landmarks/spot cards and mission medals. Make progress and next unlock visible.

### Suggested rewards and balancing
Use simple thresholds tuned against actual gameplay, e.g. core story mission completion earns one progression marker, up to three nonessential medals (bronze/silver/gold) for objective improvements; optional XP for clean completion/variety, repeat rewards capped or diminishing. Story unlock is based on completion, not gold medals. Failed missions may retain documented discovery or small practice progress only if fair; prevent duplicate progression on reload, repeatedly pressing continue, retry or restore. Show reward breakdown and unlock condition clearly.

Define a skill data file with id, description, prerequisites, max level, numerical cap, unlock cost, compatibility and tests. Example perks: slightly more generous landing/boost efficiency, recovery assist, variety combo reward or larger visual cue. Tune relative differences after testing. No hidden stat advantage. Add reset/respec if existing skill choices would otherwise trap a player. Keep cosmetic selections separate from gameplay stats unless intentionally declared.

### Saves
Version and validate saves, migrate from known legacy format, handle missing/corrupt fields gracefully, use safe backup/recovery if supported by current storage, and never store tokens/secrets. On unsupported local storage, tell the player progress cannot persist, keep session usable. Provide clear reset confirmation, preserve save on page reload and update. If browser-based local saves do not sync across devices, state that accurately in UI. Test migration with fixture data, fresh start, partial old save, replay, reload, completion and failure.

## 7. Upgrade all existing races, tracks and exploration

Build a city/track inventory and modernization checklist from source. Every original race/score mode and track remains reachable, unless owner explicitly approves retiring a duplicated broken asset after a verified replacement. Upgrade each with:
- unique local landmarks/route silhouettes and palette variants;
- readable race lanes, obstacle telegraphing and scalable difficulty;
- more engaging route sequences (safe variation in geometry, hazards, collectibles and checkpoint pacing), using deterministic seeds where appropriate;
- upgraded start countdown, checkpoint indicators, opponent labels, clear finish gate and results/retry;
- weather/time variants with readable surfaces, lighting and hazards;
- fair spawns, opponent behavior and recovery, capped effect counts;
- city-specific collectibles and optional side objectives;
- clear track preview and personal-best/medal data.
Keep race timings, leaderboard behavior and saved bests compatible; if route changes invalidate comparable times, version records and preserve legacy statistics rather than mixing incompatible scores.

### Rival AI
Implement or improve fair opponent behavior using existing track and movement APIs. Rivals should have readable speed/line choices, bounded reaction time, skill variance and difficulty targets. Avoid perfect obstacles/teleporting, wall clipping, invisible speed boosts and unavoidable attacks. If catch-up is used, cap it and preserve fairness. Seed deterministic replay for tests. Tune baseline Easy for beginners and higher modes for mastery, not impossible random obstacles.

### Exploration without overengineering
If engine supports route branching, present readable choices at checkpoints and ensure all routes reconnect safely. If engine supports continuous movement, add controlled small hub sections only after proof and tests. Otherwise use a city map with unlocked route nodes, alternate route variations, optional landmark discovery and mission-specific sections. The player should feel they explore Poland, while keeping browser performance and maintaining original game architecture.

## 8. Art direction: a living Polish street poster

The latest approved direction is a stylized 2D geometric cut-paper illustration translated into low-poly 3D (and attractive HD fallback), not realistic models. Use exaggerated angular proportions, restrained screen-print texture, clean silhouettes, large simple color planes, chunky shoes, minimal hair/clothing geometry, distinctive faces and no generic neon/cyberpunk aesthetic. Original artistic identity, not a reproduction of existing art or game assets.

### Visual system
| Token | Hex | Role |
|---|---|---|
| Asphalt | #181922 | UI dark, silhouettes, deep shadow |
| Paper | #E9DEC6 | Warm panels, character highlights |
| Polish red | #E83A43 | Primary actions, selected state plus shape/text |
| Amber | #FFC445 | Rewards, collectibles |
| Teal | #549DAB | Boost and cool secondary accents |

Use city-specific variations but common material/typography/color tokens. Keep gameplay objects readable in motion, use value/shape as well as color, and avoid excessive bloom, fog, glass, blur, noisy textures, fake reflections and effects masking play.

### Four skaters — visual specification
Preserve original names and signature emblems. Use the prior 2D references if supplied; prepare 3D art with one consistent geometric system.
- Stary: compact broad trapezoid shoulders, oversized arms, angular face and simple stubble, backward cream cap, cream shirt with black crown, black cargo trousers, charcoal backpack, chunky dark shoes. Cream/black/red.
- Stara: taller angular athletic shape, long simple blonde wedge hair, dark cap, cream cropped tee with black star, light wide cargo pants with charcoal panels, dark belt, chunky trainers, teal accent.
- Kuba: lanky lively silhouette, scalloped dark hair under forward cream cap, expressive grin, ivory boxy hoodie with black wave, charcoal trousers, muted teal patch, simple backpack, oversized shoes, small red detail.
- Ola: compact powerful edgy silhouette, dark geometric hair and beanie, charcoal cropped bomber, black shirt with coral/pink star, cream angular cargos, dark shoes, red waist accent. Do not copy an image of another person/character.
Use texture-baked eyes, eyebrows, seams and logos rather than geometry where appropriate; retain facial expression and smooth readable rig joints. Character pose library: idle, push, coast, lean, crouch/lift, flip/grab/manual/grind, land, recovery, fail/victory, selected portrait animation. Use fewer keyframes/loops where sufficient; inspect deforming knees/elbows and board placement.

### Signature skateboards
Use one shared light 3D skateboard mesh with separate deck texture variants and independent wheels/board transform. Standard street deck with raised nose/tail, two trucks and four wheels; avoid texture-baked hardware if wheel animations need geometry.
- The Crown (Stary): black/cream crown, red diagonal, amber accent.
- The Star (Stara): cream/charcoal star, teal shapes, yellow accent.
- The Wave (Kuba): muted teal, cream wave, burnt-red accent.
- Nightstar (Ola): burgundy/asphalt, coral star, cream lightning shapes.
Additional unlockable skins can use original Polish motifs (e.g. abstract city skyline, folk-inspired geometry, wave, tram colors) without copied logos, official emblems or third-party marks. Keep graphics readable during flips. Never invent license claims. Use supplied/generated/authorized textures; record provenance.

### Asset production and performance budgets
Targets to validate against actual renderer and hardware, not hard guarantees:
- Main character 2,000–5,000 triangles, simpler rival LOD as useful; avoid expensive hair strips or photoreal cloth.
- Complete skateboard 600–1,200 triangles, fewer if quality permits; share mesh, reuse wheel/truck geometry.
- One main material/512x512 color atlas per character when practical; 1024 only if required for readability. Board art 256x1024 or atlas allocation. Use compression/mipmaps compatible with renderer; avoid unnecessary normal maps/lightmaps.
- Reusable modular building facades, road/curb pieces, tram stops, kiosks, streetlights, trees, benches, poster columns, barriers, parked cars, collectible props. Instance/batch repeating objects; texture atlas, distance LOD/culling, object pools and deterministic variation.
- Use texture-baked/designed detail in HD and 3D instead of heavy geometry or per-object dynamic lighting. Simplified contact shadows, tinted directional light and atmospheric depth. Preserve fallback.
- Avoid loading all city art and audio at startup; load by route/city, prefetch thoughtfully; provide loading state and retry.
- Target 60 FPS desktop and playable 30 FPS lower-end mobile if representative devices can be tested, and no substantial unexplained regression from measured baseline. See QA gates for details.

If original 3D assets are not present, build minimal original procedural meshes or simplified compatible placeholders as an intermediate step, clearly log them, and plan conversion from supplied reference sheets. If the owner provides rendered Meshy GLBs, inspect topology, materials, bones, orientation, scale, file sizes and animation compatibility before integration. Do not claim access to Meshy or paid generators without configured, authorized access. Ask for missing production assets only when blocked, and continue independent game work. Final acceptance must not include visible placeholder art or broken missing textures.

### City art specifications
Use modular systems with original city motifs and distinct palettes:
- Warsaw: layered modern/prewar/postwar facades, warm kiosks, red/yellow tram cues, distant recognizable skyline; controlled dusk and day variants.
- Łódź: brick factory silhouettes, brick reds, graphic posters, converted industrial courtyards.
- Kraków: stylized historic facades, stone textures, warm ochre and green accents; no actual exact tourist route needed.
- Wrocław: colorful facades, canal/bridge cues where route supports them, cool teal and clay.
- Gdańsk: maritime/gabled warehouse motifs, amber brick, Baltic blues, dock-inspired props and wind.
- Poznań/other cities: inspect existing identity; build distinct architecture/color/accessories, not just palette swaps.
Keep outlines and atmospheric details secondary to path readability. Add small safe visual storytelling moments (market stalls, poster stacks, tram shelter, graffiti mural on designated surfaces, local event banners). No assets or images copied from copyrighted games or unlicensed sources.

### Visual effects and audio
Use short pickup bursts, dust on landing, grind sparks, subtle boosts, directional impact cues, speed lines and victory celebration; pool/cap particles; lower effects settings and reduced motion. Show effects only for real state events. Audio: preserve licensed existing sound where authorized; polish volume, responsive skating contact, wheel roll, land, trick, collect, boost, UI and ambience with original or licensed assets. Identify provenance. Do not fetch or reconstruct copyrighted game music or recognizable songs. Original sound/music assets may be generated or sourced through approved licensed workflow; if unavailable use safe existing audio and document need. Add mute, SFX/music volume where supported, browser autoplay-safe behavior and optional subtitles/dialogue. No audio is required to understand critical gameplay.

## 9. UI, UX and presentation: redesign the entire player journey

Use cohesive game interface, not web dashboard. Street-poster cutouts, bold condensed typography, cream and asphalt, selected action in red, restrained animated accents. Typography supports Polish characters and legible sizes. Use one token library and reusable UI components, consistent spacing, focus states, selection cues, contrast. Ensure no text clipping in 320px+ mobile layouts, desktop and landscape/portrait as appropriate. No unnecessary filler/decorative labels. Preserve every existing function.

### Screen-by-screen requirements
- **Title / splash**: memorable JAZDA! logo, original hero poster/crew image, minimal start action, loading, first-run/continue logic. Do not delay entry for branding.
- **Home / main menu**: primary Continue Campaign / New Game (as appropriate), Explore Poland, Quick Race, Score Run, Skaters/Boards, Skills/Journal, Options/Credits. Show current city and next mission only if useful. Keep original accessible modes and existing menu controls.
- **Campaign map**: clear chapter/city nodes, status, unlocked missions, next goal, medals, optional challenges and progress. Poland map is graphic not navigation; show locations accurately enough with no misleading geographic claims. Controller/touch/keyboard alternative list.
- **Mission selection/briefing**: city image, title, story dialogue, objective(s), medal targets, skater and equipment selection, difficulty/assist, retry/skip intro controls.
- **Character selection**: four large illustrated/3D previews, distinct personalities/emblems, mastery and unlock progress, board/outfit preview, selected state, no giant empty panels. Show real stats or clearly label cosmetic differences.
- **Customization / board garage**: rotating board preview or light 2D image, deck top/bottom art, unlock condition, earned/equipped indicators, reversible choices. No inaccessible unlock confusion.
- **Skills / mastery**: visually coherent skill branches, prerequisites, costs, level, effects, confirmation on spending, stats in understandable terms.
- **City/track selection**: city-specific preview, track name, mode, route difficulty, personal best, discoveries; weather/time where already available.
- **HUD**: distinguish campaign, race and score mode; top mission objective/progress and checkpoints, score/combo, race position/timer, speed/boost group, current trick/landing feedback, required collectibles. Use large readable metrics and minimal obstruction; use icons + text for important states.
- **Pause**: resume, restart/checkpoint, controls, settings, exit with clear save behavior; pause simulation and timer reliably.
- **Results**: clear success/failure, reason, score/time/position, objective checklist, medals/rewards and new unlocks, retry/next/return. Never silently award or duplicate rewards.
- **Journal / story recap**: unlocked character arc segments, cities/landmarks, completed missions, medal and discovery totals. All cutscenes replayable/skippable.
- **Options**: controls and remap, audio, graphics/quality/fallback, reduced motion, accessibility assists, language, data/reset confirmation; display settings apply and persist; no dead controls.
- **Credits**: real attribution, licenses, staff/assets/technology, return navigation. Do not fabricate people.
- **Error/loading states**: clear progress when possible, responsive retry, safe fallback and message; no blank screens. Offline/missing assets don't destroy progress.

### Accessibility and localization
Support keyboard focus and clear visual focus, meaningful labels, adequate touch controls, color-independent cues, subtitle/text readability, reduced motion/camera shake, high contrast if feasible, forgiving assist/difficulty, pause and retry. Keep both Polish and English where existing language design allows; translate all new strings consistently with centralized keys and Polish glyphs. Do not invent a promise of full accessibility; test supported flows, document limitations. Avoid automatically playing loud sound. Enforce focus management on modal/menu transition.

## 10. Architecture and data implementation

Use actual project structures and conventions; below is logical design, not mandatory file paths or framework. Prefer small maintainable systems with stable interfaces:
- `GameState`: mode, renderer, current session, selected skater/board/city, input/camera, quality/time/weather, scene transitions;
- `Physics/Movement`: frame-independent simulation state, input buffers, movement, collision, jump/land/trick/boost recovery;
- `MissionEngine`: data definitions, objective tracking, event subscriptions, completion/failure, checkpoints, retry/resume;
- `Campaign`: unlock graph, chapter/mission records, story dialogues and journal;
- `Progression`: XP/reputation, medals, reward idempotency, skill rules, unlock/equipment;
- `SaveStore`: validated versioned schema and legacy migration;
- `TrackRegistry`: city/track IDs, route data, visuals, challenge placements, seeds, gameplay rules;
- `RendererAdapter`: 3D and HD consistent simulation state with different graphics; graceful fallback;
- `AssetManager`: route-specific loading, reuse, pooling, texture/material mapping and resource cleanup;
- `UI`: simulation-independent state, localization, component styles, input and accessibility;
- `Audio`: original/authorized cues and volume preferences;
- `DevTools`: test fixtures, deterministic seed, replay/debug flags unavailable in public build if not desired.

### Data model example (adapt to actual language)
```json
{
  "id": "c1_m01",
  "chapterId": "c1",
  "cityId": "verified_warsaw_id",
  "trackId": "verified_existing_track_id",
  "titleKey": "mission.c1_m01.title",
  "briefingKey": "mission.c1_m01.briefing",
  "requires": [],
  "objectives": [
    {"type": "checkpoint", "targets": ["cp1", "cp2", "cp3"]},
    {"type": "successfulJump", "count": 1}
  ],
  "success": {"allObjectives": true, "finish": true},
  "medals": {"bronze": {"complete": true}},
  "rewardId": "mission_c1_m01_first_clear",
  "retryPolicy": "checkpoint_or_restart",
  "next": ["c1_m02"]
}
```
Placeholder IDs must be mapped to actual track/marker data and validated. Add a validator that finds duplicate IDs, missing localization/asset/track links, impossible prerequisites, cyclic/unreachable campaign graph, invalid objective values, missing rewards and legacy content coverage. Validate every mission at build/test time.

Use parameterized seeded tests for track generation, playable route and obstacle clearance. Unit-test objective semantics separately from UI. Save raw session state only when intentionally resumable; otherwise stable progression/checkpoints. Do not introduce needless backend, real-time multiplayer, remote database, tracking, paid services or account system. Keep GitHub Pages/static compatibility unless owner approves architecture change.

## 11. Production milestones and execution gates

Maintain checkboxes/status in PRODUCTION_STATUS.md. Do not mark complete unless actual acceptance evidence exists. Work through every unblocked milestone without waiting for unnecessary routine signoff; if dependencies require a decision, complete independent slices and ask only for blocking decisions.

| Gate | Implementation result | Acceptance evidence |
|---|---|---|
| G0 Audit | Real repo/renderers/controls/tracks/saves inventoried; baseline | Git branch, verified run commands, baseline screenshots, metrics, issue list |
| G1 Stability | Baseline defects fixed, tests and reproducible dev build | Renderer diagnostics, core tests, smoke play, legacy migration fixture |
| G2 Vertical slice | Warsaw route + 1 skater + coherent art + jump/landing + 1 campaign mission + results | Playable start-to-finish, matched screenshot comparison, no mechanic regressions |
| G3 Core gameplay | All movement/trick/camera/AI/feedback changes via data/state | Input/physics tests, gameplay videos/screens, hardware quality checks |
| G4 Campaign | Full chapters, 24 mission definitions and playable objectives, story/journal | Data validation, each mission played/tested, finale/postgame |
| G5 Progression | Mastery/skills/unlocks/rewards/save migration and customization | Unit and E2E progression/restore tests, no duplicate rewards |
| G6 Visual rollout | All original cities/tracks/races updated, four skaters/boards, props/ui/HD | Coverage table; matched captures for every city/mode, fallback checks |
| G7 UX/audio | Complete menus, HUD, options, pause, results, accessible UI/audio | Keyboard/touch flow, viewport screenshots, focus/audio/reduced motion checks |
| G8 Polish | Fix all blocking issues, improve repeated visual/gameplay review; feature freeze | Bug log, scorecard, benchmark evidence, no visible placeholders |
| G9 Release | Build, licenses, clean branch/PR, owner-authorized live deployment | Exact tested commit, production URL verification, rollback instructions |

**Vertical slice is only a gate, never the final deliverable.** Complete all gates. After major milestones keep one useful local checkpoint commit if the owner allowed local commits. Avoid giant commits; preserve previous working changes. If an issue requires an architectural decision, record alternatives and why. If a feature turns out technically infeasible within real constraints, propose an equivalent scope adjustment, get approval and update acceptance—not silently reduce the scope.

## 12. Self-testing, debugging and visual review: mandatory repeat loop

Claude must play the actual game and inspect actual rendered output, not merely read files. Use project-supported tools and available local browser automation (e.g. Playwright if already installed or approved). If browser screenshots are unavailable, explain and obtain screenshots/video from owner; continue code tests and don't claim visual approval.

### Iteration loop for every major change
1. Reproduce current behavior from clean local run with documented command and deterministic conditions where possible.
2. Identify root cause or design weakness using code inspection, screenshots and logs; formulate small change and acceptance test.
3. Implement scoped change; run unit/static/build tests, inspect lint; fix test failures rather than disabling assertions.
4. Launch actual game, interact with menus, play affected mode(s), capture comparable screenshots of before/after at same viewport, track, skater, seed/time/weather, quality and renderer.
5. Analyze new images directly. Check silhouette, clarity, road composition, text legibility, model clipping, hands/feet/board, shadows, props, menu hierarchy, HUD, feedback, style consistency and responsiveness. Identify at least the highest-impact remaining actionable issues.
6. Inspect console, network asset errors, runtime exceptions and dev overlay; take frame-time/asset load measurements as feasible.
7. Revise and repeat until the accepted design/quality gate is met. Do not endlessly tweak subjective polish once measurable acceptance and owner-approved art direction are met.
8. Update status, evidence, touched files, tests, known limitations and next task. Commit only in approved scope.

Compare screenshots objectively, not "looks good." Use visual regression screenshots for stable scenes/UI; allow legitimate art changes by updating baseline deliberately after approval. Runtime video/frames can reveal animations that a still image cannot. Test normal play and edge conditions, not just debug-manipulated obvious paths.

### Automated tests (minimum)
- Build, syntax/lint/type checks if present; create lightweight equivalent test harness when missing. Do not assume npm scripts without inspection.
- Five core simulation categories: input/movement and delta-time invariance; jump/landing/trick qualification; collision/respawn/safe checkpoint; AI path/race finish; pause/timeout/timing.
- Mission engine: complete all objectives, partial completion, out-of-order checkpoint, retry, fail, time limit, skip dialogue, reward exactly once; data validator and graph reachability for every mission.
- Progression: XP/reputation, medal thresholds, mastery, unlock prerequisites, equip, skill purchase/respec, no double award; old/fresh/corrupted save migration.
- Track/city selectors: all legacy IDs reachable, valid new track/mission links, deterministic seeded level generation; weather/time variants maintain readable playable obstacles.
- Renderer: prefer 3D where supported, fallback on failure, no blank scene, release/disposal on change, restore after context loss if supported, performance settings retained.
- UI: keyboard navigation and focus, selection, start/retry/results/continue/back/pause, settings persistence, responsive viewports, all existing functions preserved. No inaccessible dead controls.
- Audio: autoplay-safe start, mute/volume, settings persistence and no persistent duplicate loops; licensed/authorized asset audit.
- Security/reliability: no keys/secrets in repository/assets, safe save parsing and DOM/text rendering, no unexpected tracking/network or external account requirements.

### Browser end-to-end scenarios
Automate stable scenarios where possible using existing local toolchain. Record actual test results (Pass/Fail/Not run) not just test names:
A. Fresh profile → launch → title → tutorial → mission complete → rewards → chapter unlock → reload → progress preserved.
B. Returning legacy profile → migration → old assets/records/unlocks remain → original quick race and score run work.
C. For each skater: select, board equip, start, steer, jump, trick, collision and recovery, pause/resume, finish/retry.
D. Each campaign mission ID: start, required events available, complete/fail, reward idempotency. Validate all 24, including story ending/postgame; use deterministic simulation tests for permutations and representative real play for every mission; no inaccessible mission.
E. All existing city/track IDs in legacy modes, each city at least one campaign/local challenge. Representative day/night/rain/snow if those modes exist; screenshot evidence for each city.
F. Touch/mobile widths and keyboard; controller only if supported/test hardware available. Tab visibility and resize; audio unlock. Test screen reader/focus where feasible; report untested assistive tech.
G. GPU-supported 3D plus forced HD fallback; invalid 3D device/asset failure gracefully handled.
H. Long run of repeated city/mission/renderer transitions and at least 15 minutes of play; look for memory growth, frame-rate decline, new errors or failure to clean up resources.
I. Release preview on clean origin/storage or new browser session; ensure relative URLs work under /Jazda/, no 404 asset paths, correct cache/deployment, reload and direct landing site works.

### Quality and performance measurement
Define a reproducible baseline and test hardware + browser, viewport, quality setting, time/weather, seed and track. Report frame time p50/p95 or stable FPS, initial load and total asset bytes, performance during four active skaters, memory/GC trends if available, number of console errors and UI layout defects. Targets:
- Desktop aim stable 60 FPS where realistic (16.7 ms mean frame time); lower-spec/mobile aim playable 30 FPS (33.3 ms mean). Use actual benchmark evidence; do not claim mobile tested without actual device/emulation distinction.
- No substantial unexplained performance regression vs baseline. If a trade-off is accepted, provide settings fallback and documented measured cost.
- Fast first interaction; split/lazy-load art by city; use same asset budget basis across baseline vs post. No excessive network requests for nonexistent assets or huge uncompressed models.
- No new critical console errors, uncaught runtime exceptions, broken saves, invisible collision hazards or impossible campaign gates.
- No known P0/P1 bugs (crash, blank, lost progress, unavailable core mode, impossible mission, broken deployment, inaccessible primary action). P2/P3 minor issues triaged and either fixed or disclosed with owner acceptance before release.

### Visual quality scorecard (each 1–5, with screenshot evidence)
Art cohesion; character readability; city identity; materials/lighting; camera/animations; input feedback; HUD/readability; menu craft; route/mission quality; accessibility/contrast; performance perception; completeness. Target ≥4 on each, overall 4+ with no P0/P1 defects. Ratings are an internal structured critique, not an external certification. Record what specifically changed and what the owner may judge differently. Aesthetic judgment must be supported by image comparisons and gameplay observations.

## 13. Release definition of done

All of the following must be true before recommending public deployment:
- Every milestone complete or an explicitly approved scope change documented. Full campaign: intro, chapters, mission objectives, story progression, finale and postgame. All retained cities get specific challenges and are playable; original legacy modes/tracks preserved and improved.
- Four distinct polished skaters, signature boards, believable responsive movement and animations, coherent art direction, expressive menus/HUD, upgraded assets, no obvious placeholders or broken textures.
- Progression, skill system, unlocks, rewards and previous save compatibility verified; no repeated-award exploit.
- All acceptance tests above run to the extent tooling permits; failures fixed, untested scenarios clearly labeled with reason and required owner follow-up. No P0/P1 issues or misleading performance claims.
- Both renderer paths functional where supported; performance measured vs baseline, fallback and reduced visual quality modes available, mobile/desktop responsive.
- Full real game visual review with matched screenshots, clear old/new evidence, a representative full playthrough/replay of campaign and legacy modes, documented limitations and results.
- Rights manifest for all new assets, generated/original/third-party status and license/attribution, no unauthorized copied game art/music, no secrets. No unapproved paid/multi-user/cloud dependencies.
- Production build/missing assets, Git diff/branch, relative asset paths for GitHub Pages, cache behavior, site config and deployment workflow verified. Keep source and evidence necessary for future maintenance; exclude secrets/build waste.
- Owner sees release summary and approves exact deployment commit/target; verified live release after authorization.

## 14. Git, publishing and rollback

Use the repository's existing GitHub Pages deployment process. Determine whether Pages serves a branch/folder, build output or a GitHub Actions workflow; do not assume configuration or change it blindly. Build and verify the same release artifact locally and preview under the /Jazda/ base path. Use existing pipeline and avoid adding new hosting services.

### Required pre-release report to owner
- feature summary, full campaign mission/city coverage table and legacy feature retention;
- before/after screenshots or links from local evidence and actual before/after metrics;
- automated test command results, manual play scenarios, renderer/mobile limitations;
- exact branch and commit, changed files, migration, dependency/asset licensing and known issues;
- exact production deployment mechanism and URL, expected effects, rollback commit/plan;
- explicit request to authorize publishing that exact tested release.

After approval, follow the actual configured path. Push/merge/deploy only the reviewed release (using owner-authorized credentials, no token in chat or code). Do not use force-push, publish an untested branch, modify secrets or share unrelated files. Wait for deployment workflow to finish and inspect actual result and errors. If auth, repository permission or deployment action needs the owner to perform a step, ask for that specific step; do not pretend published. Keep rollback straightforward: known prior working commit, normal revert/approved deployment path, compatible save migration.

### Post-deployment verification
Open https://magwima.github.io/Jazda/ (or verified configured site). Check it is the intended release; use displayed build/version or artifact/commit evidence rather than assumptions. Inspect actual main menu, renderer/fallback state, start and complete first mission, quick race/score run, skater/board selection, save/reload, responsive viewport and network/console logs. Confirm no broken asset links under subpath or stale cache. Verify public build contains only intended content. Record final URL, commit, deployment time, verifications and known limitations. If failure, fix on branch/test; republish only with appropriate authorization or rollback. The live site isn't "done" until verified.

## 15. Final handover

Return a concise but evidence-backed handover:
1. What changed and where (all chapters, modes, movement, art, UI/saves).
2. Link/location of local build or approved live URL and exact commit/version.
3. Screenshots/videos showing real gameplay, menus, characters, cities and before/after comparisons.
4. Test and benchmark summary, failed/untested items and limitations.
5. Remaining nonblocking issues/optional future features, not hidden missing core scope.
6. Instructions to run, test, add cities/missions/characters/deck skins, migrate saves, build, deploy and rollback.
7. Confirm whether production is verified live, blocked by exact reason, or awaiting owner authorization.

## 16. Persistent session continuation checklist

At the end of each work chunk (and before context resets), update PRODUCTION_STATUS.md:

```text
Branch / current commit:
Current gate:
Completed and verified:
Actual run/test commands:
Evidence paths and measurements:
Open bugs and severity:
Approved scope adjustments:
Blocked tasks / required owner action:
Next concrete implementation task:
Deployment authorization/status:
```

When a new session starts, read this master specification, CLAUDE.md and status, check git status and latest commits, validate that evidence matches current branch, continue from first incomplete gate. Do not redo verified work unnecessarily. If new code invalidates a prior gate, mark it reopened and retest. Never falsely check off a gate.

### Final instruction
Make Jazda! a coherent, playable, memorable Polish skateboarding adventure that respects its existing identity. Work as a production team, not as a one-shot code generator. Be relentless about real gameplay, debugging, visual quality and completeness, but practical about browser constraints, asset availability, ownership, permissions and cost. Complete every unblocked gate and produce a release the owner can verify and be proud to publish.

# END MASTER PRODUCTION SPECIFICATION

## Helpful official references
- Claude Code setup: https://code.claude.com/docs/en/setup
- Claude Code workflows and image input: https://code.claude.com/docs/en/common-workflows
- Claude Code project guidance: https://code.claude.com/docs/en/memory
- GitHub Pages documentation: https://docs.github.com/en/pages
- Meshy image-to-3D for supplied assets: https://docs.meshy.ai/en/webapp/image-to-3d

This brief is self-contained. Optional pre-existing art references may be supplied separately in the repository. No source or production site was modified by creating this document; Claude must verify the live project and implementation.
