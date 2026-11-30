# Scene Test 9: captured stair collision fixes

The two supplied traces show virtually zero active-play server reconciliation error. The actual captured collision layout reproduced a complete walking lock at x36.5990567 / z17.7797877, eye height5.3498566. Before this update all four directions remained stuck without jumping. Movement can now reduce an existing overlap rather than rejecting every escape step. The trace also records a fall into the gap between the two flights near a turn.

Landings are larger, ramp endpoints match their edges, and continuous inner collision guards keep the player from entering the flight gap. Guard endpoints leave room for landing turns. Tests use the captured map geometry as well as the new guards and landings. They verify walking escape from the exact stuck coordinate, full routes without jumping, gap protection, and landing turns. The source imported materials are retained. A browser visual playtest is still needed.

Deploy all files and all FOUR public parts together, verify /health reports scene-test-9, hard-refresh and create a new room. Try walking up and down without jumping. The ammo fixes and trace download remain included. If a new spot catches, press Escape and download a fresh movement trace immediately.

# Scene Test 9: immediate ammo, durable reload, step-up handling

Deploy this build instead of 7. Replace all project files and all four public/page-*.part files, commit/push, wait for deployment, verify /health shows scene-test-9, hard-refresh, and create a new room.

Ammo and the low-ammo indicator now follow the actual local weapon runtime immediately. Reload completion updates the count when the local reload animation finishes. Shot and reload serial numbers persist across request delays; duplicate packets do not spend ammo or restart reload. The server processes earlier shot intents before starting a requested reload. Remote hit/damage state remains authoritative. This is not a full lag-compensated weapon system; server processing can still trail the local animation.

The shared step-up limit is 42cm, and movement checks the destination support and head clearance when resolving a low riser. Walls that still intersect the raised capsule remain blocking. The camera eases the vertical change for grounded step transitions, while actual jump/fall physics remain fixed-step. Original stair materials are retained. The imported inner staircase has not been visually playtested in this authoring environment.

If the inner or outer stairs still snap: reproduce once, press Escape, immediately click Download movement trace, then attach warehouse-movement-trace.json. It captures the actual loaded collision layout and recent client/server positions rather than relying only on simplified test stairs. The active correction maximum excludes pause/respawn corrections; Worst frame reports a retained frame interval peak. The pause rollback identified in build 6 is fixed here too.

# Scene Test 9: stair movement diagnosis

Deploy all files together. Verify /health is scene-test-9, hard-refresh, create a new room.

Reproduce the snap on the OUTSIDE stairs. Immediately press Escape and click Download movement trace in the pause card. Attach warehouse-movement-trace.json in this chat. Do this within about 15 seconds so the event is inside the recorded window. The file includes the last 20 seconds of frame and input/snapshot samples plus the exact collision layout generated from your loaded map. It does not include room authentication tokens or guest names. This enables investigation of the actual geometry and movement history, which a screenshot cannot supply.

The active correction maximum now excludes pause/respawn corrections. Worst frame retains the longest frame interval for the page session. Pausing stops generating new movement but lets previously predicted steps reach the server instead of discarding them and rolling back to an old position. This fixes a separate pause rollback; it is not claimed to resolve the reported stair snap before pausing.

# Scene Test 9: movement clock and display fixes

A delayed-input simulation reproduced vertical reconciliation errors: the server advanced unsequenced gravity while the input queue was empty, then advanced gravity again for delayed input steps. Active movement now advances only on sequenced commands. Paused or stale players still receive idle gravity. The same 140ms round-trip walking/jumping scenario now has no positional corrections in the automated test. This is a reproduction of one code defect, not proof that every deployed snap is fixed.

The legacy solo jump impulse no longer runs during multiplayer. The camera interpolates between fixed movement steps, so 60Hz movement displays more evenly on higher-refresh rendering. The diagnostic panel now retains the largest correction over the last 10 seconds. Re-test flat ground, jumps, the doorway and stairs after deployment. Capture the panel during symptoms. Press N to show/hide it.

Replace the server files and all four public parts together; commit and push. Check /health for scene-test-9, hard-refresh, and create a new room. Exact imported geometry and subjective motion still require browser playtesting.

# Scene Test 9: open bridge entrances, smooth stair collision, diagnostics

Replace all project files and ALL FOUR public/page-*.part files together, commit, push, wait for Render, then verify /health shows scene-test-9. Hard-refresh and create a new room.

The bridge entrance fence panels are cut at the access corridor on each finished floor, including their collision geometry. Visible stairs retain individual treads, but movement uses continuous inclined surfaces. Ammo returns to plain white text; it turns red at 10 or fewer bullets. The separate Reload indicator is retained.

Network diagnostics appear at the upper left. Press N to hide/show. FPS measures actual frame intervals. RTT is the HTTP input round trip (includes network and request processing), jitter is variation between request round trips, state age is time since the last SSE snapshot, gap is the last inter-snapshot interval, server is engine tick processing time, pending is unacknowledged movement, correction is the latest reconciliation distance before visual smoothing. These measurements identify symptoms, not the exact location of a network fault.

To diagnose: stand still 15 seconds, walk through the door, then walk up the stairs. Capture the panel when the problem occurs. Try the same test solo in a fresh room. Compare wired versus Wi-Fi, or try a phone hotspot on the same PC. Only change one factor at a time. High RTT or jitter with steady FPS points toward connection/request delays. Growing pending counts indicate input delivery or server catch-up trouble. Long snapshot gaps with steady input RTT suggest the stream or server delivery. Low FPS points toward local rendering/main-thread load. Large corrections only at one physical spot with otherwise steady metrics point toward geometry or movement mismatch. The old input transport remains HTTP plus SSE; this patch does not claim to replace it with WebSockets.

Small corrections blend visually; large corrections and respawns apply immediately. Visual smoothing does not change collision, authoritative hits or movement speed. The original GLB files stay intact in the embedded data; fence openings are generated on the loaded geometry. Browser visual testing is still required for the exact imported fence and stairs. Automated tests cover smooth incline traversal without jumping, fixed-step movement, input backlog recovery, and the existing lobby/combat/terminal routes.

# Doorway / connection recovery update

Scene Test 9 fixes the movement command backlog and removes the forced slow-connection pause. Delayed movement batches can catch up using a bounded server time budget. If a long delay occurs, prediction briefly waits and recovers automatically. Walking is now 3 m/s, sprinting 4.5 m/s, with a slightly lower jump. Detailed floor queries allocate less memory and grounded movement skips unnecessary ceiling checks.

All server and public part files must be replaced together. After pushing the commit and waiting for a successful Render deployment, check /health for scene-test-9, hard-refresh, then create a new room. Actual doorway crossing still needs a browser playtest on the deployed map; the authoring environment cannot run the 3D browser.

# Scene Test 9: Warehouse → Construction → Terminal

This update is a scene test, with no enemy bots, van, extraction timer, storyline or Command dialogue. The reviewer, WST/MAD question banks, WST SA4, cafe guests including Goldthread, rifle iron sights and mouse sensitivity remain in the page.

## Update your existing GitHub + Render project

1. Extract the ZIP. Open the warehouse-multiplayer folder inside it.
2. In GitHub Desktop, select your existing deployed repository, then Repository > Show in Explorer.
3. Replace the project files with the contents of the extracted folder. In particular replace engine.cjs, movement.cjs, server.cjs, package.json and test.cjs, and add scene-layout.cjs if it is not already there.
4. In your clone's public folder, remove the OLD page-*.part files, then copy in ALL FOUR new files: page-001.part, page-002.part, page-003.part, page-004.part. Keep their names unchanged. Do not try to edit or open them as separate HTML pages. Do not upload the ZIP itself.
5. In GitHub Desktop, commit all changes together, then Push origin. A suitable commit message is “Add construction scene and terminal test”.
6. Wait for Render to finish deploying the new commit. Build Command stays npm install; Start Command stays npm start. No environment variables or database are needed.
7. In the Render logs, look for “Warehouse scene-test-9 listening on ...”. You can also open your Render URL followed by /health; it should show build: scene-test-9.
8. Everyone must reload the WEBSITE, not an old downloaded HTML. Press Ctrl+Shift+R. Create a new room; old rooms end when Render deploys.

All four part files are under GitHub's browser per-file upload limit. The server streams them together. Do not mix parts from old and new versions. If deploying from scratch, put package.json at the repository root, connect the repository as a Node Web Service on Render, select the Free instance, set npm install / npm start and leave Root Directory blank.

## Start and join

- Open CS2. Wait for “Assets ready”. Renderer and texture decoders need internet access to cdn.jsdelivr.net.
- Enter your name.
- Test solo creates a private one-player room and launches the same scene. It requires the deployed Node service, but does not require another player.
- Create room opens a waiting lobby. Share the website URL and room code.
- Friends enter their names and the code, then Join room. The lobby lists the players, with the host marked.
- The host clicks Start Game. A single player is allowed. Up to four players are supported.
- Everyone enters the scene/permits mouse capture. Browsers may require each participant to click Enter scene after the host starts, because pointer lock requires a user gesture.
- Players spawn side by side inside the warehouse.

## Scene route

Exit through the warehouse loading bays. Follow the yard toward the construction building to the right. The building is the supplied concrete-frame GLB at real-world scale. A constructed steel switchback stair tower and bridges provide access to its detected finished slab levels. Level signs mark the landings.

The terminal is the supplied data-terminal GLB, placed on an upper construction floor, normally Level 3 when at least three finished slabs are detected. The HUD reports the actual selected level. Floors are detected from horizontal slab geometry after the compressed GLB loads; the generated stairs match those slab heights.

The high formwork, rebar, roof edges and unfinished construction details are not all intended as walkable destinations. The accessible routes are the finished slabs and added stairs/bridges. Mind the open edges. There is no fall-damage system; falling outside supported ground below the map triggers respawn.

## Terminal test

Move close on the SAME floor. The prompt “Press E to hack the terminal” appears. Press E once. The server starts a shared, non-interrupting 60-second progress bar on the right. You can walk away after starting it. When finished it says “Hack Complete”. Nothing else starts. A new room resets the terminal; pressing E again does not restart a completed hack.

## Movement and feedback

WASD moves, either Shift key sprints, Space jumps, right mouse aims with iron sights, left mouse fires, R reloads, E interacts, Esc pauses local input. The browser still needs a normal game tab for mouse capture. The existing fallback uses drag-to-look and Space-to-fire if pointer lock is blocked, so mouse capture is recommended for jump testing.

Both client and server run the same fixed 60 Hz movement, height/step support, ceiling checks and floor collision. Local movement is predicted immediately; unacknowledged inputs are replayed after server snapshots. This reduces input delay but cannot eliminate network latency or hardware frame drops.

Remote player firing keeps the existing upright Aim/Walk pose rather than playing the backward-leaning Fire pose. Muzzle/shot feedback remains separate from body stance.

Damage adds red/bloody screen edges. Death shows “Respawning in 3” with a countdown. After three seconds the server searches for a safe, supported location close to a living teammate on their level. If there is no living teammate or no safe nearby location, it uses the warehouse spawn. There is no bot combat in this build. Friendly fire is intentionally still enabled so friends can test hits, death and team-relative respawns. A solo tester can explore and hack without combat.

The bottom-right ammo counter is larger. At 10 bullets or fewer, a small “Reload · R” prompt appears near the rifle. It hides during reload or death. There are still no player hands.

## Verification and limits

Automated tests cover lobby/host-only start/solo start, synchronized jump and sprint, client/server prediction agreement, walking all generated stair/bridge routes through four storeys, ceiling collision, floor-blocked shots, terminal distance/floor validation, the complete hack timer, damage, reload, three-second respawn near an upper-floor teammate and real HTTP/SSE serving of the complete split page.

A separate JavaScript UI harness checks lobby visibility, host controls, death countdown, low-ammo prompt, hacking display, upper-floor prompt gating and upright firing animation selection. Uploaded GLBs are embedded unchanged, and their compression requirements and metadata have been checked.

A real browser visual/multiplayer playtest was NOT possible from the authoring workspace. Please test the live scene after deployment, especially slab detection, stair/building joins, terminal placement and full client/server movement on the actual models. If reporting an issue, include a screenshot, the level, and the scene build from /health. Runtime geometry metadata is available in window.sceneTestInfo for debugging.

Networking remains a small friends-only HTTP-input/SSE-state prototype, not competitive shooter netcode. The room creator supplies generated collision geometry, so this is not cheat-proof. Rooms, scores and terminal state are held in memory and reset on server restart. Render Free can sleep, restart and impose usage/bandwidth limits. Each initial page load is about 52 MiB, so avoid unnecessary reloads during normal play.

## Files

- server.cjs: serves the HTML parts and session endpoints, lobby start, terminal interaction and SSE snapshots.
- engine.cjs: rooms, shared hack state, movement validation, damage and team-relative respawn.
- movement.cjs: shared floor-height, ceiling, ray-blocking and fixed-step physics.
- scene-layout.cjs: deterministic stair/bridge specifications, also used by the tests.
- public/page-001.part through page-004.part: the combined reviewer/game page split for GitHub uploads.
- test.cjs: run npm test locally with Node 22 or later.
- render.yaml: optional Render Blueprint; manual settings above work too.

## Asset provenance

Warehouse, concrete-frame-build and data-terminal supplied in the conversation, from tevy (CC0). Loading doors are opened for access; a procedural stair tower, bridges and terminal platform are added. Original character and rifle assets were supplied by the user. No new enemy or vehicle assets are introduced.
