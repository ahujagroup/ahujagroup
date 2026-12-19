import { access, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const planner = 'assets/field-7d42a9';
const html = await readFile('src/' + planner + '/index.html', 'utf8');
const worker = await readFile('src/' + planner + '/sw.js', 'utf8');
const version = html.match(/planner\.js\?v=([\w-]+)/)?.[1];
if (!version || !worker.includes('planner.js?v=' + version) ||
    !worker.includes('visit-planner-shell-v' + version)) {
  throw Error('The planner and offline cache versions must match');
}

// Verify the private connection once on production builds, never during local tests.
if (process.env.VERCEL_ENV === 'production') await import('./check-storage.mjs');

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
const assets = [
  planner, 'assets/logos', 'assets/fonts/manrope.woff2', 'assets/fonts/OFL-Manrope.txt',
  'pwa-icon-192.png', 'pwa-icon-512.png', 'pwa-maskable-512.png'
];
for (const asset of assets) {
  await cp('src/' + asset, 'dist/' + asset, { recursive: true });
}
for (const name of ['index.html', 'planner.js', 'sw.js', 'manifest.webmanifest']) {
  await access('dist/' + planner + '/' + name);
}
// Keep the encrypted planner intact under its own view in the same PWA scope.
const out='dist/'+planner+'/';
await mkdir(out+'shared',{recursive:true});
await writeFile(out+'shared/index.html',html);
await cp(out+'ui/index.html',out+'index.html');
await rm(out+'ui/index.html');
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
// Retire only the previous corporate worker if its old endpoint is requested.
await writeFile('dist/sw.js', `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('ahuja-pwa-')) await caches.delete(key);
  await self.registration.unregister();
})()));
`);
console.log('Visit Planner built from local assets.');
