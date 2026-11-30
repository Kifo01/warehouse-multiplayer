# Operation Dead Signal — Mission 10

## Update your existing GitHub / Render project

1. Extract this ZIP. Open the warehouse-multiplayer folder.
2. In GitHub Desktop, select your deployed repository, then Repository > Show in Explorer.
3. Replace the root project files, including engine.cjs, mission.cjs, movement.cjs, scene-layout.cjs, server.cjs, package.json and BUILD.json.
4. Replace the ENTIRE public folder. This build has ONE page file, public/page-001.part, plus public/assets. Copy every asset. Delete the obsolete page-002.part, page-003.part and page-004.part from your clone. Do not open the .part file directly or upload the ZIP as the application.
5. Commit all changes together, then Push origin. Suggested message: Add Dead Signal mission and van extraction.
6. Wait for Render's deployment to finish. Build Command: npm install. Start Command: npm start. No database or environment variables are required.
7. Open your service URL followed by /health. It should say ok: true and build: dead-signal-10.
8. Hard-refresh the website using Ctrl+Shift+R, then create a NEW room. All players use the same website URL and deployment.

All individual files are below GitHub's 25MiB browser upload limit. The HTML is under 0.5MB. The largest individual model is about 17MB. Models and cafe artwork are served by the Node service, so public/assets must be deployed with the page. BUILD.json checks the server/page version and file hashes at startup. A partial or mixed installation now gives a clear error instead of silently loading a half-working page.

If deploying from scratch, connect the repository as a Node Web Service. Keep the repository root as the service root. Choose your region during creation. This package does not change an existing service's region.

## Playing

Open CS2. Enter your name and choose Test solo or Create room. Friends enter the code and Join room. The host clicks Start Game. One to four players are supported; every participant may need to click Enter simulation to allow mouse capture.

WASD move, mouse look, left click fire, right click iron sights, Shift sprint, Space jump, R reload, E interact, Esc pause, N show/hide diagnostics.

## Mission flow

- Spawn in the warehouse. Command briefs the squad using bottom-centre captions. Player lines use the names entered in the lobby; Command and Raven One have distinct colours.
- Travel to the construction site and locate the terminal. Press E nearby to start the shared 60-second download.
- After the download, return to the WAREHOUSE YARD. A separate 60-second transport countdown starts when the hack completes.
- Raven One drives in during the final eight seconds and parks in the yard, around x0 / z21. Its wheels roll, it slows to a stop, and its supplied model includes lights, glass and interior details. The original GLB contains no authored animation clips; the driving, wheel motion and boarding camera are procedural.
- When the vehicle is on station, the right objective changes to Extract. Approach the REAR, around x-3.6 / z21, and press E. A short camera transition places you aboard. Boarded players are protected and cannot keep moving or firing.
- Every connected squad member must board. Solo extraction works with one player. Once everybody is aboard, the van drives away and Mission Complete appears. Return to the lobby to create a new mission.

The right objective text has no opaque box, border or outline. The hack progress bar remains visible during the transfer. Radio lines are timed by the server and shared across the room. The player who actually activates the terminal delivers the hacker's lines. Solo dialogue uses Command instead of inventing a second player.

The notes' contact, firefight and hostile pursuit lines were adapted to the events available in this version. Enemy waves are not added here. The download remains an uninterrupted 60 seconds, with an encryption-status line rather than a fake lockout. The Directorate is not revealed.

## Study and cafe

The existing WST and MAD banks and assessment selection remain intact. All six cafe guest artworks are included as local assets. Study-state writes now tolerate blocked/full browser storage so navigation can still initialize. Cafe audio and question-driven serving are retained.

## Checks and limits

Automated checks cover the complete hack / pickup / whole-squad boarding / departure sequence, solo room support, extraction distance checks, van collision, exact model/image HTTP delivery, existing weapons and movement, and the captured stair geometry. Page-script initialization is checked with normal and blocked storage, and confirms cafe image assignment and room/navigation click handlers. These are code and simulated-DOM checks, not a real-browser visual playtest.

The authoring browser was unavailable, so actual appearance, steering-wheel orientation, imported material rendering and subjective stair/boarding smoothness still need a browser playtest. Three.js and compressed-texture decoder modules still load from the existing pinned jsDelivr URLs; the game browser needs internet access to that CDN. GLB assets are supplied locally by this service.

If a staircase still catches: Esc > Download movement trace, then attach warehouse-movement-trace.json. The recording contains collision geometry and recent motion; it excludes authentication tokens. Existing improvements include immediate local ammo feedback, durable shot/reload requests, overlap escape and protected stair turns.
