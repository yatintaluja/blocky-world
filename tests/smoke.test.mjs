// Smoke test for the shipped page in build/.
//
// It serves the compiled page over HTTP and drives it in a real browser, because
// that is the artifact this repo ships: build/ is what runs. The checks are the
// things a parent would notice first if a build went out broken - the page renders,
// a world can be started, the canvas paints, and the hotbar works.
//
// Run: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const BUILD_DIR = fileURLToPath(new URL('../build/', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

let server, browser, baseUrl;

before(async () => {
  server = createServer(async (req, res) => {
    const path = decodeURIComponent(req.url.split('?')[0]);
    const file = join(BUILD_DIR, path === '/' ? 'index.html' : path.replace(/^\//, ''));
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/`;

  browser = await chromium.launch({
    // The game renders with WebGL. Headless Chrome only has a software GL
    // implementation, which it refuses to use unless asked to.
    args: ['--enable-unsafe-swiftshader'],
    executablePath: process.env.CHROME_PATH || undefined,
  });
});

after(async () => {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
});

async function openGame() {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('.bw-start', { timeout: 15000 });
  return { page, errors };
}

test('the page loads and offers five worlds and five characters', async () => {
  const { page, errors } = await openGame();
  assert.equal(await page.title(), 'Blocky World');
  const worlds = await page.$$eval('.bw-world-btn', (els) => els.map((el) => el.innerText.trim()));
  assert.equal(worlds.length, 10, `expected 5 worlds and 5 characters, got ${worlds.length}`);
  for (const name of ['Meadow', 'Snow', 'Desert', 'Island', 'Town']) {
    assert.ok(worlds.includes(name), `world "${name}" is missing from the start screen`);
  }
  assert.deepEqual(errors, [], 'the page threw while loading');
  await page.close();
});

test('starting Creative mode paints the world', async () => {
  const { page, errors } = await openGame();
  await page.getByRole('button', { name: 'Creative', exact: true }).click();
  await page.waitForSelector('.bw-start', { state: 'detached', timeout: 15000 });
  const canvas = await page.evaluate(() => {
    const el = document.querySelector('canvas');
    if (!el) return null;
    const gl = el.getContext('webgl2') || el.getContext('webgl');
    return { width: el.width, height: el.height, gl: !!gl };
  });
  assert.ok(canvas, 'the game did not create a canvas');
  assert.ok(canvas.width > 0 && canvas.height > 0, 'the canvas has no drawing surface');
  assert.ok(canvas.gl, 'the game did not get a WebGL context');
  // The scene only redraws when something moves it, so drive the camera and check
  // that the picture changes. An unchanged screen after input is a frozen game.
  const still = await page.screenshot();
  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(700);
  await page.keyboard.up('ArrowUp');
  await page.waitForTimeout(200);
  const moved = await page.screenshot();
  assert.ok(!still.equals(moved), 'the view did not change after pressing forward');
  assert.deepEqual(errors, [], 'the page threw after starting a world');
  await page.close();
});

test('the hotbar renders every block and the selection moves', async () => {
  const { page } = await openGame();
  await page.getByRole('button', { name: 'Creative', exact: true }).click();
  await page.waitForSelector('.bw-start', { state: 'detached', timeout: 15000 });
  const slots = await page.$$('.bw-hotbar .bw-slot');
  assert.ok(slots.length >= 10, `the hotbar should offer at least ten blocks, got ${slots.length}`);
  const before = await page.$eval('.bw-slot-on', (el) => el.innerText.trim());
  await slots[4].click();
  const after = await page.$eval('.bw-slot-on', (el) => el.innerText.trim());
  assert.notEqual(before, after, 'clicking a hotbar slot did not change the held block');
  await page.close();
});
test('a message never sits under the tool chip on a phone', async () => {
  // The hint is how the game talks to a player: "Creative: endless blocks, and
  // you can fly!", "Stand beside the bed, then tap Sleep." On a phone the tool
  // chip moves down into the same band, so a message can be painted underneath
  // it and the child reads half a sentence. Assert the two never overlap.
  const { page, errors } = await openGame();
  await page.getByRole('button', { name: 'Creative', exact: true }).click();
  await page.waitForSelector('.bw-start', { state: 'detached', timeout: 15000 });
  const hint = page.locator('.bw-hint');
  await hint.waitFor({ state: 'visible', timeout: 5000 });
  const boxes = await page.evaluate(() => {
    const h = document.querySelector('.bw-hint');
    const t = document.querySelector('.bw-tool');
    if (!h || !t) return null;
    const a = h.getBoundingClientRect();
    const b = t.getBoundingClientRect();
    return {
      text: h.innerText.trim(),
      overlapW: Math.round(Math.min(a.right, b.right) - Math.max(a.left, b.left)),
      overlapH: Math.round(Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)),
      hint: [Math.round(a.top), Math.round(a.bottom)],
      chip: [Math.round(b.top), Math.round(b.bottom)],
    };
  });
  assert.ok(boxes, 'the message or the tool chip was not on screen');
  assert.ok(
    !(boxes.overlapW > 0 && boxes.overlapH > 0),
    `the message "${boxes.text}" is painted under the tool chip: ${boxes.overlapW}x${boxes.overlapH}px of overlap, message at ${boxes.hint}, chip at ${boxes.chip}`,
  );
  assert.deepEqual(errors, [], 'the page threw while showing the message');
  await page.close();
});
