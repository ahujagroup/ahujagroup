# Visit Planner

This project serves the Visit Planner at its existing installation path. Open the original private link to work with the shared plan. The bare path opens a temporary session. Keep the full private link and all credentials out of Git and logs.

## Build and test

Use a current Node.js LTS. Run `npm ci` and `npm run build`. The static assets in `src` are already optimized. The production build uses Node's built-in modules and no runtime npm dependencies.

Run `CHROMIUM_PATH=/path/to/chromium npm test` to check editing, syncing, navigation and layout against synthetic data. The test runner uses Playwright's Chromium installation if that variable is absent. The tests do not require private access.

## Deployment

Keep the same Vercel project, domain, app scope, private Blob store, and production connection. The production build verifies that it can read an encrypted record before publishing. The firewall must allow the existing app resources, the two planner APIs, and the exact encrypted plan path on its private Blob host. Keep storage private. The route optimization service uses its own Google Maps credential when configured.

Change the script version in the planner HTML and both version references in its service worker together when updating the app shell. The service worker caches only static resources. The client checks the shared plan every 5 seconds during active use and every 30 seconds after one minute of inactivity. Hidden tabs skip scheduled reads. Pending edits remain in memory until saved. Keep the page open until the save is confirmed.
