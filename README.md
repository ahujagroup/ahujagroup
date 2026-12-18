# Visit Planner

This project serves the Visit Planner at its existing installation path. Open the original private link to work with the shared plan. The bare path opens a temporary session. Keep the full private link and all credentials out of Git and logs.

## Build and test

Use a current Node.js LTS. Run `npm ci` and `npm run build`. The static assets in `src` are already optimized. The production build uses Node's built-in modules and no runtime npm dependencies.

Run `CHROMIUM_PATH=/path/to/chromium npm test` to check editing, syncing, navigation and layout against synthetic data. The test runner uses Playwright's Chromium installation if that variable is absent. The tests do not require private access.

## Deployment

Keep the same Vercel project, domain, app scope, private Blob store, and production connection. The production build verifies that it can read an encrypted record before publishing. The firewall must allow the existing app resources, the two planner APIs, and the exact encrypted plan path on its private Blob host. Keep storage private. The route optimization service uses its own Google Maps credential when configured.

Change the script version in the planner HTML and both version references in its service worker together when updating the app shell. The service worker caches only static resources. The production build skips npm installation. When Vercel supplies the prior commit, changing only the README or tests skips the deployment. A new runtime file or configuration change still triggers a build.

## Sync and data safety

Opening the original private link loads the shared plan. Tap **Refresh** to check for edits from other devices. Returning to the app and reconnecting also check for changes. There is no periodic cloud polling. A screen left open can show older information until you refresh.

Edits save immediately while online. GPS sends changed distance totals when tracking is enabled. A failed save can retry up to three times, and then waits for your action or a reconnection. Pending edits stay in memory. Keep the page open until the save is confirmed. If another device changed the same plan and you see a conflict, copy the unsaved details before accepting a replacement plan.
