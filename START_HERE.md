# Deploy your reviewer + warehouse multiplayer

This folder is the complete project. Your reviewer, cafe, Goldthread, WST SA4, mouse sensitivity and iron-sight rifle settings are retained. No database, API key, credit card for a paid plan, or local server is required by this project. Choose Render's Free instance explicitly; Render may have its own account verification requirements.

## 1. Extract

Extract Warehouse_Multiplayer_Render.zip. Open the extracted warehouse-multiplayer folder.

You should see package.json, server.cjs, engine.cjs, movement.cjs, test.cjs, render.yaml, START_HERE.md, and a public folder with page-001.part, page-002.part and page-003.part. The part files are intentional: the server streams them together into the complete game page. Do not rename, edit, open as HTML, or combine them manually.

## 2. Create a GitHub repository

1. Sign in at https://github.com.
2. Click + at the top right, then New repository.
3. Name it warehouse-multiplayer. Private is fine.
4. Create the repository.
5. Use the “uploading an existing file” link, or Add file > Upload files.
6. Drag the CONTENTS of the extracted warehouse-multiplayer folder into the upload area, including the public folder. Do not upload the ZIP and do not nest the entire project inside another folder.
7. Commit changes.
8. Confirm package.json and server.cjs are visible on the repository's first page. Open public and check that all three .part files are present.

Each part is under GitHub's 25 MiB browser-upload limit. If your browser won't preserve folder structure, upload the six root files first, create public/page-001.part via the normal folder upload flow or use GitHub Desktop to copy the entire extracted folder structure and publish it. Do not paste binary part contents into GitHub's text editor.

## 3. Deploy on Render

1. Sign in at https://dashboard.render.com.
2. Click New + > Web Service. Choose Web Service, not Static Site.
3. Connect GitHub if requested. Authorize Render to access this repository.
4. Select warehouse-multiplayer and click Connect.
5. Set:
   - Name: warehouse-friends (or another available name)
   - Language/Runtime: Node
   - Branch: main (or the branch you uploaded)
   - Root Directory: leave BLANK, if package.json is at the repository root
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type: Free
6. Choose the closest available region to the players; use Singapore if available for your selected plan and most players are in the Philippines. Everyone must use this same service.
7. No database, secret, or environment variable is needed. The code uses Render's PORT automatically and listens on 0.0.0.0.
8. Click Deploy Web Service.
9. Wait for Live. The log should show “Warehouse multiplayer listening on ...”.
10. Open the HTTPS onrender.com URL shown on the service page.

render.yaml is included for optional Blueprint deployment; the manual steps above do not require importing it.

## 4. Play with friends

1. Everyone opens the SAME Render website link in a regular browser tab. Do not open an old downloaded HTML file.
2. Open the CS2 tab. Let the warehouse and models finish loading. Internet is needed for Three.js and the KTX2 texture decoder.
3. Enter your name and click Create room. Wait for a six-character room code.
4. Send your friends BOTH the Render website URL and that code.
5. Friends open CS2, enter their names, enter the code, then click Join room. Only the first person clicks Create room.
6. Everyone clicks Enter multiplayer/Enter simulation and allows mouse capture.
7. WASD moves. Left mouse shoots. Right mouse uses iron-sight zoom. R reloads. Shift sprints. Esc pauses your input, not the shared match. Space jumps when mouse capture is active. Either Shift key sprints. Jump position and airborne hit targets are synchronized.
8. Up to four players can join. It is free-for-all; every other player is an opponent. There are no enemy bots inside multiplayer rooms.
9. Death automatically respawns after about four seconds. The scoreboard above the game shows player names, kills and deaths.
10. Leave room returns you to single-player. Restart does not reset an ongoing multiplayer room.

The first person who creates a room supplies collision data generated from the embedded warehouse. Let model loading finish before creating the room. All players must use this same deployed version.

## 5. What to expect

This is a small friends-only prototype, not CS2-quality networking. Server updates arrive over a persistent SSE stream; inputs use short HTTP requests at up to 20 updates/sec. This avoids extra packages and supports Render web services. Expect more input delay on distant connections; local movement is predicted immediately and reconciled with acknowledged server inputs. Other players are interpolated. There is no shot lag compensation or rollback yet.

The server owns positions, ammo, firing cooldown, damage, kills, deaths and respawns. It validates movement against the room collision layout. Hit targets use simple standing head/body volumes rather than exact animated limb geometry. The room creator's collision layout is trusted, so this is not competitive anti-cheat.

The server doesn't need a GPU: each player's browser renders the assets. Performance and actual internet latency still need a multi-browser test after deployment. Local tests cover room limits, invalid tokens, movement collision, obstruction of shots, damage/scoring, reload, respawn and real HTTP/SSE delivery.

Rooms and scores live in memory. Refreshing requires joining again; disconnected players are removed after roughly 30 seconds. A fifth player can join after a disconnected slot clears. If the server restarts, room codes and scores reset. There are no accounts or persistent stats.

Render Free sleeps after 15 idle minutes and may take about a minute to wake. It has usage/bandwidth limits and can restart. Each player initially downloads about 48 MB of game content, so avoid repeatedly refreshing. Do not assume unlimited free bandwidth.

## Troubleshooting

- Cannot find package.json: files were nested in an extra folder. Move them to the repo root, or set Root Directory to that exact folder.
- Blank/missing page: confirm public contains all three page-*.part files, unchanged.
- Room not found: use the SAME Render URL; room may have ended/restarted. Create a new room.
- Room full after a refresh: wait 30 seconds or create a new room.
- Model/decoder loading failure: allow access to cdn.jsdelivr.net; inspect the message under the game and retry. Browser extensions or network filtering can block the decoder.
- Initial website loading is slow: wait for Render's cold start. Do not repeatedly redeploy.
- You cannot see your friend: check that both players joined the same room, then click Enter multiplayer on each browser.
- Movement feels delayed: pick a closer Render region and use a stable connection. This version is an initial implementation, not low-latency competitive netcode.

## Updating later

Replace changed project files in GitHub and commit. Render normally redeploys the connected branch. A deploy ends current in-memory rooms, so update between matches.

## Sources

Render Node deployment: https://render.com/docs/deploy-node-express-app
Render web services/port binding: https://render.com/docs/web-services
Render free limits: https://render.com/docs/free
GitHub browser-upload limits: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
Warehouse model: https://tevy.dev/models/warehouse (CC0; doors opened for gameplay)

## Updating from the first multiplayer ZIP

Replace engine.cjs and all three public/page-*.part files, and add movement.cjs to the repository root. The simplest method is to copy ALL the contents of this updated project into your existing local clone and accept replacement of matching files. In GitHub Desktop: Commit to main, then Push origin. Wait for Render to finish deploying. Have every player hard-refresh the website (Ctrl+Shift+R) and create a NEW room. Do not mix old client files with the new server. The update restarts current rooms.
