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
  let stored, writes = 0, reads = 0, requests = 0;
  let failReads = false, failNextWrite = false, failWrites = false, offline = false;
  await page.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === root || url.pathname === root + 'planner.js') {
      return route.fulfill({path: 'src' + root + (url.pathname === root ? 'index.html' : 'planner.js')});
    }
    if (url.pathname !== '/api/field-sync/') return route.fulfill({status: 404});
    requests++;
    if (offline) return route.abort('internetdisconnected');
    if (request.method() === 'GET') {
      reads++;
      if (failReads) return route.fulfill({status: 503, json: {}});
      if (!stored) return route.fulfill({status: 404, json: {}});
      if (request.headers()['if-none-match'] === stored.etag) return route.fulfill({status: 304});
      return route.fulfill({json: stored});
    }
    if (failNextWrite || failWrites) {
      failNextWrite = false;
      return route.fulfill({status: 503, json: {}});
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
  async function expectQuiet(label, seconds = 600) {
    const start = requests;
    // Run every pending timer once, skipping repeated one-second clock updates.
    await page.clock.fastForward(seconds * 1000);
    await settle();
    assert.equal(requests, start, label);
  }
  async function checkRead(id) {
    const start = reads;
    const button = page.locator('#' + id);
    assert.ok(await button.isVisible(), id + ' must be available');
    await button.evaluate(el => el.click());
    await settle();
    assert.equal(reads, start + 1, id + ' makes exactly one read');
  }
  await settle();
  assert.equal(reads, 1, 'Only one read is needed at startup');
  assert.equal(writes, 1, 'The local fixture initialized the encrypted cloud plan');
  // Exercise every interval for the full first ten minutes, including an active tab.
  await page.clock.runFor(600000);
  await settle();
  assert.equal(requests, 2, 'No polling for ten minutes after startup');
  for (let i = 0; i < 60; i++) {
    await page.evaluate(() => {
      document.dispatchEvent(new Event('scroll'));
      document.dispatchEvent(new PointerEvent('pointerdown'));
      document.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown'}));
    });
    await expectQuiet('Browsing must not schedule cloud requests', 10);
  }
  assert.equal(requests, 2, 'No immediate reads on scrolling or other browsing activity');
  await checkRead('syncRefresh');
  await expectQuiet('Refresh does not start polling');
  await page.evaluate(() => setStatus(plan.stops[0], 'Arrived'));
  await settle();
  assert.equal(writes, 2, 'Saving an edit is immediate even after idle');
  await expectQuiet('Saving does not start polling');

  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {value: true, configurable: true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expectQuiet('Hidden tabs do not poll');
  const beforeFocus = reads;
  await page.evaluate(() => { delete document.hidden; window.dispatchEvent(new Event('focus')); });
  await settle();
  assert.equal(reads, beforeFocus + 1, 'Focus refreshes immediately');

  await expectQuiet('Focus does not start polling');
  failReads = true;
  await checkRead('syncRefresh');
  await expectQuiet('Failed refresh waits for an explicit retry');
  failReads = false;
  await checkRead('syncRetry');
  await expectQuiet('Manual retry does not start polling');

  offline = true;
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', {value: false, configurable: true});
    window.dispatchEvent(new Event('offline'));
    setStatus(plan.stops[0], 'Completed');
  });
  await settle();
  assert.equal(writes, 2);
  await expectQuiet('Offline edits wait for reconnect');
  offline = false;
  await page.evaluate(() => { delete navigator.onLine; window.dispatchEvent(new Event('online')); });
  await settle();
  assert.equal(writes, 3, 'Reconnecting flushes the pending edit immediately');
  assert.equal(await page.evaluate(async value => (await decryptSnapshot(value)).plan.stops[0].status, stored.value), 'Completed');
  await expectQuiet('Reconnect does not start polling');

  failNextWrite = true;
  await page.evaluate(() => setStatus(plan.stops[0], 'Scheduled'));
  await settle();
  assert.equal(writes, 3, 'Transient write failure left the plan unsaved');
  await page.clock.fastForward(60000);
  await settle();
  assert.equal(writes, 4, 'Pending edits still retry after a transient write failure');
  await expectQuiet('Scheduled retries stop after a successful save');
  // A persistent outage should not wake the connection indefinitely.
  failWrites = true;
  const beforeFailure = requests;
  await page.evaluate(() => setStatus(plan.stops[0], 'Arrived'));
  await settle();
  for (const ms of [5000, 10000, 20000]) {
    await page.clock.fastForward(ms);
    await settle();
  }
  assert.equal(requests - beforeFailure, 4, 'One save plus three retries');
  assert.equal(await page.evaluate(() => cloudDirty), true);
  await expectQuiet('Retries are capped even when the network stays down');
  failWrites = false;
  await page.locator('#syncRetry').evaluate(button => button.click());
  await settle();
  assert.equal(writes, 5);
  await expectQuiet('No polling after recovering the pending write');
  assert.deepEqual(errors, []);
  console.log('Zero scheduled sync requests while idle, browsing or hidden. Refresh, focus, retry and reconnect passed.');
} finally {
  await browser.close();
}
