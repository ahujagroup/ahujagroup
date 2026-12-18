import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {chromium} from 'playwright-core';

// Intercept every URL, including the private sync endpoint. No real plan or server is used.
const origin = 'http://127.0.0.1';
const root = '/assets/field-7d42a9/';
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
try {
  const page = await browser.newPage({serviceWorkers: 'block'});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let stored, writes = 0, reads = 0, failReads = false, offline = false;
  await page.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === root || url.pathname === root + 'planner.js') {
      return route.fulfill({path: 'src' + root + (url.pathname === root ? 'index.html' : 'planner.js')});
    }
    if (url.pathname !== '/api/field-sync/') return route.fulfill({status: 404});
    if (offline) return route.abort('internetdisconnected');
    if (request.method() === 'GET') {
      reads++;
      if (failReads) return route.fulfill({status: 503, json: {}});
      if (!stored) return route.fulfill({status: 404, json: {}});
      if (request.headers()['if-none-match'] === stored.etag) return route.fulfill({status: 304});
      return route.fulfill({json: stored});
    }
    const {etag, value} = request.postDataJSON();
    if (etag !== (stored?.etag ?? null)) return route.fulfill({status: 409, json: {}});
    stored = {etag: '"' + (++writes) + '"', value};
    return route.fulfill({json: {etag: stored.etag}});
  });
  await page.addInitScript(() => {
    localStorage.setItem('tufit-field-7d42a9', JSON.stringify({plan: {stops: [{name: 'QA visit'}]}}));
    sessionStorage.setItem('visit-planner-download-dismissed-v2', '1');
  });
  await page.clock.install({time: new Date('2026-12-16T08:59:00Z')});
  await page.clock.pauseAt(new Date('2026-12-16T09:00:00Z'));
  await page.goto(origin + root + '#visit=' + randomBytes(32).toString('base64url'));
  const settle = () => page.waitForFunction(
    () => !cloudInitializing && !cloudSaving && !cloudReading, null, {polling: 5, timeout: 5000});
  // Finish each async response before advancing to the next heartbeat.
  async function advance(seconds) {
    const start = reads;
    for (let t = 0; t < seconds; t += 5) {
      await page.clock.runFor(5000);
      await settle();
    }
    return reads - start;
  }
  await settle();
  assert.equal(writes, 1, 'The local fixture initialized the encrypted cloud plan');
  await advance(90);
  const idle = await advance(60);
  assert.equal(idle, 2, 'Clean idle tabs poll twice a minute');
  await page.evaluate(() => setStatus(plan.stops[0], 'Arrived'));
  await settle();
  assert.equal(writes, 2, 'Idle throttling must not delay edits');

  await page.evaluate(() => Object.defineProperty(document, 'hidden', {value: true, configurable: true}));
  assert.equal(await advance(90), 0, 'Hidden tabs do not poll');
  const beforeFocus = reads;
  await page.evaluate(() => { delete document.hidden; window.dispatchEvent(new Event('focus')); });
  await settle();
  assert.equal(reads, beforeFocus + 1, 'Focus refreshes immediately');

  failReads = true;
  const failures = await advance(60);
  assert.ok(failures > 0 && failures < 6, 'Failed reads back off, got ' + failures + ' attempts/min');
  failReads = false;
  offline = true;
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', {value: false, configurable: true});
    window.dispatchEvent(new Event('offline'));
    setStatus(plan.stops[0], 'Completed');
  });
  await settle();
  assert.equal(writes, 2);
  offline = false;
  await page.evaluate(() => { delete navigator.onLine; window.dispatchEvent(new Event('online')); });
  await settle();
  assert.equal(writes, 3, 'Reconnecting flushes the pending edit immediately');
  assert.equal(await page.evaluate(async value => (await decryptSnapshot(value)).plan.stops[0].status, stored.value), 'Completed');
  assert.deepEqual(errors, []);
  console.log('Idle sync passed. Reads per minute:', idle, 'idle, 0 hidden,', failures, 'during errors. Focus and writes worked.');
} finally {
  await browser.close();
}
