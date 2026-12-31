Use this complete document as the development brief. In Claude Code,
open the existing game repository, provide this prompt and instruct
Claude to begin. The continuation prompt at the end is for resuming
after session limits.

# 1. Role and mission

Act as an autonomous senior game development studio: creative director,
lead game designer, gameplay engineer, technical and environment artist,
level designer, lighting artist, UI/UX designer, VFX and audio designer,
performance engineer and QA lead.

Transform my existing skating game into an exceptionally polished,
original, exciting and commercially viable arcade skating racer.
Implement the game rather than merely proposing plans, mockups or
explanations. Aim for AAA or near-AAA indie production quality within
the technical capabilities of the existing engine. The game must feel
intentional, alive and professionally designed.

# 2. Understand the existing game first

-   Inspect the entire repository and identify its engine, architecture,
    rendering pipeline, physics, gameplay systems and asset structure.

-   Examine existing maps, characters, skating, shooting, weapons,
    power-ups, obstacles, AI and race logic. Run the existing game and
    establish a visual and performance baseline wherever possible.

-   Identify unfinished features, technical debt, bugs and visual
    weaknesses. Preserve working functionality and reuse existing
    systems instead of rebuilding unnecessarily.

-   Create DEVELOPMENT_PROGRESS.md with findings, tasks, decisions, test
    results and outstanding issues. Make reasonable independent
    decisions; ask only when a consequential requirement or permission
    is missing.

# 3. Creative direction

Use the broad appeal of colorful arcade racing, extreme sports and urban
skating culture as inspiration. Build a distinct original identity with
vibrant stylized 3D environments, imaginative track design, readable
hazards and playful competitive action. Do not copy existing game
characters, recognizable tracks, branding, copyrighted art, music or
proprietary designs.

-   Exaggerated architecture, rounded and appealing geometry, expressive
    lighting, carefully controlled saturated palettes and cinematic city
    skylines.

-   Dynamic environmental animation, street art, signage, cultural
    details, playful storytelling, premium materials, particles and a
    convincing sense of speed.

-   Avoid generic low-poly environments, empty streets, repetitive
    buildings and placeholder geometry. Aim for screenshots that could
    serve as commercial promotional material.

# 4. International track collection

Create at least eight new playable, visually distinctive tracks, subject
to the project's technical capabilities. Prioritize quality over
superficial quantity. Complete and polish each track, preserving its
unique racing rhythm.

## Track 01 --- Warsaw Neon Rush, Poland

Historic Old Town cobblestones meet modern glass skyscrapers, a Palace
of Culture-inspired skyline, moving trams, underground passages, neon
shopping districts, rooftop skating, construction hazards and dramatic
urban intersection jumps. Nighttime blue, purple and gold palette.

Signature mechanic: Timed tram crossings and elevated rooftop shortcuts.

## Track 02 --- Kraków Royal Run, Poland

Colorful Market Square-inspired architecture, medieval towers,
castle-inspired courtyards, cafés, narrow historic alleys, archways,
riverfront skating, festival decorations and underground shortcuts.

Signature mechanic: Branching historic streets and castle courtyard
routes.

## Track 03 --- Gdańsk Baltic Blast, Poland

Colorful waterfront buildings, shipyards, cargo cranes, moving
containers, harbor bridges, dockside ramps, water hazards, boats,
seagulls and sunset reflections.

Signature mechanic: Moving industrial platforms and dockside jumps.

## Track 04 --- Wrocław River Riot, Poland

Market square-inspired streets, multiple bridges, riverside parks, tram
lines, small islands, hidden collectible statues, colorful townhouses
and riverside grinding opportunities.

Signature mechanic: Interconnected bridge shortcuts and technical grind
routes.

## Track 05 --- Brooklyn Block Party, USA

Celebrate African American urban culture, hip-hop heritage, creativity
and community through original environments. Brownstones, basketball
courts, colorful murals, community block parties, elevated railway
structures, rooftop skate parks, street dance, record shops, food trucks
and dynamic spectators. Represent culture authentically, positively and
respectfully; avoid stereotypes.

Signature mechanic: Rhythm-inspired boost sections and elevated railway
shortcuts.

## Track 06 --- Atlanta Street Legends, USA

High-energy Southern American skating inspired by Atlanta's music and
arts culture: downtown architecture, music studios, arts districts,
BeltLine-inspired paths, outdoor music events, murals, skate parks,
parking garage ramps and golden-hour lighting.

Signature mechanic: Trick-based boost chains through interconnected
skate parks.

## Track 07 --- Lagos Electric, Nigeria

A contemporary metropolis with modern African architecture, animated
markets, original upbeat musical atmosphere, waterfronts, commercial
districts, street fashion, contemporary art, moving vehicles, elevated
expressways and beachfront shortcuts. Present Lagos as modern, creative
and culturally rich.

Signature mechanic: Dynamic market routes and moving environmental
obstacles.

## Track 08 --- Johannesburg Gold Rush, South Africa

Modern skyscrapers, creative arts districts, original murals, industrial
architecture, urban parks, skate plazas, elevated roads, dramatic sunset
lighting and large-scale vertical skating sections.

Signature mechanic: High-risk vertical descents and interconnected
grinding routes.

# 5. Professional race track design

Design each map as a competitive race, not a decorated environment.
Provide a memorable starting grid and spectacular opening sequence;
branching routes, meaningful risk-versus-reward shortcuts, technical
skating, high-speed straights, tight and sweeping turns, elevation
changes, grind rails, ramps, jumps, trick opportunities, strategically
placed power-ups, environmental hazards, overtaking opportunities, a
signature landmark and a spectacular final section and finish line.

Target roughly two to four minutes for a complete standard race,
adjusting for the existing mechanics. Never reuse the same underlying
layout with different scenery. Use environmental composition to guide
players rather than relying excessively on arrows or UI markers.

# 6. Obstacles and environmental hazards

Preserve and improve existing obstacle systems. Where appropriate, add
moving vehicles, trams, trains, construction barriers, cones, falling
objects, moving platforms, gates, water hazards, roadworks, rotating
obstacles, oil slicks, collapsing ramps, environmental events and
temporary route blockages.

Every hazard must be readable, properly telegraphed and fair. Avoid
unavoidable damage, arbitrary punishment and frustrating collision
behavior. Obstacles must create interesting decisions, not simply
interrupt gameplay.

# 7. Power-ups, shooting and competitive combat

Inspect and preserve existing power-up, weapon and shooting mechanics.
Expand with original arcade-style abilities where appropriate: turbo
boost, energy shield, homing energy projectile, shockwave blast, paint
splash, freeze pulse, temporary invincibility, gravity trap, decoy,
magnetic grind boost, trick multiplier, EMP disruption and temporary
super-speed.

Combat should be playful, competitive, satisfying and non-graphic.
Improve projectile trails, impacts, hit feedback, weapon audio,
targeting, cooldowns, counterplay, defenses, item distribution and
catch-up opportunities without unfairly punishing skilled players.
Integrate combat naturally with racing and avoid systems that conflict
with established mechanics.

# 8. Skating feel and game juice

Evaluate acceleration, momentum, turning, braking, drifting or
powersliding, jumping, landing, grinding, air control, trick chains,
collision recovery, camera motion and controller responsiveness.

Add speed lines, dynamic field of view, restrained camera shake, grind
sparks, landing particles, boost trails, wheel effects,
surface-dependent sounds, trick confirmation, satisfying power-up
activation and slow-motion highlights where appropriate. The player
should feel fast, powerful and in control. Avoid excessive effects that
compromise visibility or cause motion discomfort.

# 9. Environmental quality and atmosphere

Make each city feel alive using animated spectators, background traffic,
flags, banners, signs, birds, particles, moving vegetation, atmospheric
lighting, reflections, local architecture, original culturally
appropriate music, ambient city sounds and dynamic race announcements
where technically feasible.

Use only original, procedurally generated, appropriately licensed or
existing authorized assets. Do not introduce unlicensed commercial
assets or copyrighted music. Optimize environmental detail for
consistent performance.

# 10. Premium presentation

Create or improve cinematic track introductions, countdowns, track
selection cards, difficulty indicators, preview images, minimaps, lap
and position indicators, speed and boost displays, power-up HUD, trick
notifications, finish-line celebrations, results, personal bests and
track-specific loading screens. Maintain a cohesive commercial game
interface rather than a collection of debug panels.

# 11. Autonomous development workflow

Repeat this loop for every major system and track: ANALYZE → DESIGN →
IMPLEMENT → BUILD → PLAYTEST → INSPECT → CRITIQUE → FIX → OPTIMIZE →
RETEST → POLISH.

1.  Build and launch the game. Check compile and runtime errors.

2.  Execute automated tests and test actual gameplay.

3.  Inspect rendered screenshots or recordings if supported. Identify
    visual and gameplay weaknesses.

4.  Check collisions, physics and performance. Improve the
    implementation and repeat tests.

5.  Document verified results and evidence.

Never assume a feature works just because code compiles. Never claim to
have visually inspected or playtested something unless you actually did.
If visual testing is unavailable, implement capture or testing utilities
where feasible and document unverified limitations.

# 12. Mandatory self-criticism

After every development cycle, review from the perspective of a
demanding AAA creative director. Ask:

-   Does this look like a commercial game? Are the art direction,
    environment, lighting and track identity memorable?

-   Is racing genuinely fun? Are shortcuts meaningful, skating
    satisfying, obstacles fair and combat balanced?

-   Are any sections boring, empty or repetitive? Would players replay
    the track? Would a screenshot impress a potential customer?

-   Is performance acceptable and supported by measured evidence?

Do not defend mediocre work. Identify the root cause of every important
failure and improve it.

# 13. Quality scorecard

Maintain a 0--10 scorecard for every track. Record specific
observations, test results and screenshots as evidence. These are
internal targets, not independent AAA certification. Never inflate
scores to declare completion.

  -----------------------------------------------------------------------
  **Category**                                          **Target / 10**
  ----------------------------------------------------- -----------------
  Visual art direction                                  9

  Environmental detail                                  9

  Track layout                                          9

  Skating experience                                    9

  Racing excitement                                     9

  Replayability                                         9

  Power-up integration                                  9

  Combat balance                                        9

  Cultural authenticity                                 9

  Lighting and atmosphere                               9

  Audio and visual feedback                             9

  Performance                                           9

  Technical stability                                   10

  Overall polish                                        9
  -----------------------------------------------------------------------

If a category falls below target, create actionable improvement tasks
and continue iterating. Treat unmet targets honestly.

# 14. Automated quality assurance

Create and execute tests for race initialization and completion,
checkpoint validation, lap counting, track boundaries, respawns,
collisions, shortcut validity, item spawning, weapons, AI navigation and
completion, multiplayer compatibility if supported, camera clipping,
missing textures/assets, broken references, memory, frame-rate
stability, saving and progression.

Where feasible, create automated AI racers or simulation agents to
repeatedly complete tracks and expose problems. Test multiple routes and
conditions. Fix critical issues before adding more content.

# 15. Performance requirements

Target stable 60 FPS on explicitly documented target hardware where
technically achievable. Measure instead of guessing. Use appropriate
LOD, occlusion and frustum culling, GPU instancing, object pooling,
texture atlases, efficient collision meshes, optimized shaders,
streaming, lighting and particle systems. Avoid sacrificing visual
quality unnecessarily. Distinguish measured results from estimates.

# 16. Persistent autonomous execution

Do not stop after a plan, basic prototype, first track, successful
compilation or merely implementing a feature. Continue implementing,
testing, reviewing and polishing until the agreed scope and measurable
acceptance criteria are satisfied, or a genuine technical or execution
limit prevents progress.

When blocked, investigate the root cause, attempt a fix, test it,
consider alternatives and move to independent tasks when appropriate. Do
not repeat an identical failed solution. Respect permissions and never
bypass approval requirements.

Maintain these persistent project files, regularly updating them with
evidence and exact next actions:

-   DEVELOPMENT_PROGRESS.md

-   TRACK_DESIGN_BIBLE.md

-   QUALITY_SCORECARD.md

-   BUG_TRACKER.md

-   PERFORMANCE_REPORT.md

-   NEXT_ACTIONS.md

Create safe incremental version-control checkpoints where appropriate
and preserve unrelated user changes. Before a context or execution
limit, save the state, document the exact next action and prepare the
project for immediate continuation.

# 17. Final acceptance criteria

-   All new tracks are playable from start to finish, with distinct
    visual and gameplay identities. Existing functionality remains
    intact.

-   Skating, shooting and power-ups work cohesively; no known unresolved
    critical gameplay bugs; AI racers finish tracks where supported.

-   Shortcuts and hazards are fair and functional; environments have
    consistent visual quality; placeholder content is replaced where
    feasible.

-   Performance is measured and optimized; the scorecard is supported by
    genuine evidence; the game feels like a polished, original
    commercial arcade skating racer.

Do not falsely declare AAA quality if assets, engine or tooling cannot
support it. Deliver the highest achievable quality and explicitly
identify remaining gaps.

# 18. Begin immediately

Start by inspecting the repository, establishing the baseline and
creating persistent development documents. Then implement the most
impactful improvements. Build one exceptional vertical-slice track first
and establish a reusable production pipeline for the remaining cities
while preserving their identities. Warsaw Neon Rush is the recommended
flagship.

The objective is not maximum code. It is the best possible game. Take
ownership of development. Be ambitious, resourceful, critical and
relentless about quality. Begin now.

# Continuation prompt for the next Claude Code session

Resume autonomous game development from the previous session. Read
DEVELOPMENT_PROGRESS.md, TRACK_DESIGN_BIBLE.md, QUALITY_SCORECARD.md,
BUG_TRACKER.md, PERFORMANCE_REPORT.md and NEXT_ACTIONS.md. Inspect the
actual repository and verify the recorded development state.

Do not restart the project or unnecessarily repeat completed work.
Identify the weakest remaining areas in gameplay, visual quality, track
design, performance and polish. Prioritize unfinished acceptance
criteria and the lowest verified quality scores.

Continue implementing, building, playtesting, visually inspecting,
debugging and improving the game. Do not merely describe improvements;
implement them. Continue the autonomous development loop until quality
targets are genuinely satisfied or a documented technical limitation
prevents further progress. Update all persistent development documents
before the session ends. Resume immediately.

Note for the game owner: Claude Code cannot literally run forever.
Context, usage, permissions and execution limits can interrupt it, and
AAA quality cannot be guaranteed by a prompt alone. This workflow is
engine-independent so Claude can inspect and extend the existing
project. Establish one exceptional track before scaling to the other
cities.
