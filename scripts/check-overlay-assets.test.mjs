// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const checker = new URL('./check-overlay-assets.mjs', import.meta.url);
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

function fixture(t) {
  const temp = mkdtempSync(join(tmpdir(), 'obs overlay '));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const root = join(temp, 'repo');
  const script = join(root, 'scripts/check-overlay-assets.mjs');
  const data = join(root, 'apps/server/src/data');
  const assets = join(root, 'apps/web/public/assets');
  const bundled = join(data, 'overlay-config.json');
  const draft = join(data, 'users/admin/overlay-config.json');
  const published = join(data, 'published/miss-evil-live.json');

  function put(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, value);
  }
  mkdirSync(dirname(script), { recursive: true });
  copyFileSync(checker, script);
  const screens = {};
  for (const [id, image] of Object.entries({
    starting: 'bg-cinematic.png', live: 'live-bg.png', brb: 'brb-bg.png', ending: 'ending-bg.png',
  })) {
    const path = `/assets/${id}/${image}?v=123`;
    screens[id] = { id, backgroundImagePath: path, previewImagePath: path, imageSlots: {} };
    put(join(assets, id, image), pixel);
  }
  const qr = { imagePath: '/assets/live/qr-placeholder.png' };
  screens.live.imageSlots.qr = qr;
  put(join(assets, 'live/qr-placeholder.png'), pixel);
  for (const name of [...'0123456789', 'colon']) {
    put(join(assets, 'starting/timer_assets/gold', name + '.png'), pixel);
  }
  function save(file = bundled) {
    const config = { screens };
    put(file, JSON.stringify(file === published ? { version: 2, config } : config));
  }
  save();

  function run(status, ...args) {
    const result = spawnSync(process.execPath, [script, ...args], {
      cwd: temp, encoding: 'utf8', timeout: 10000,
      env: { ...process.env, OVERLAY_WEB_PUBLIC_DIR: '' },
    });
    if (result.error) throw result.error;
    const output = result.stdout + result.stderr;
    assert.equal(result.status, status, output);
    return output;
  }
  return { screens, qr, draft, published, bundled, assets, put, save, run };
}

test('checks the four scenes, visible QR and eleven timer images without changing the file', t => {
  const f = fixture(t);
  const before = readFileSync(f.bundled);
  assert.match(f.run(0, '--strict'), /16\/16 local files present/);
  assert.deepEqual(readFileSync(f.bundled), before);
});

test('uses the saved draft before the bundled config and honours an explicit file', t => {
  const f = fixture(t);
  f.screens.brb.backgroundImagePath = '/assets/brb/missing.png?v=example';
  f.save(f.draft);
  const output = f.run(1);
  assert.match(output, /brb background.*missing.png/);
  assert.doesNotMatch(output, /example/);
  f.run(0, '--config', f.bundled);
});

test('checks a published snapshot independently of the working draft', t => {
  const f = fixture(t);
  f.run(2, '--published');
  f.screens.live.previewImagePath = '/assets/live/preview.png';
  f.save(f.published);
  f.run(0);
  assert.match(f.run(1, '--published'), /live preview/);
  f.run(2, '--published', '--config', f.bundled);
});

test('does not silently replace a broken draft with the bundled config', t => {
  const f = fixture(t);
  f.put(f.draft, '{"screens": "incomplete data"');
  const output = f.run(2);
  assert.match(output, /Invalid JSON/);
  assert.doesNotMatch(output, /incomplete data/);
});

test('accepts an empty preview path and a hidden QR slot', t => {
  const f = fixture(t);
  f.screens.live.previewImagePath = '';
  f.qr.visible = false;
  rmSync(join(f.assets, 'live/qr-placeholder.png'));
  f.save();
  assert.match(f.run(0), /15\/15/);
});

test('a visible QR with no custom path still needs its fallback file', t => {
  const f = fixture(t);
  f.qr.imagePath = '';
  f.save();
  f.run(0);
  rmSync(join(f.assets, 'live/qr-placeholder.png'));
  assert.match(f.run(1), /live QR.*qr-placeholder.png/);
});

test('reports exact case on both macOS and Linux', t => {
  const f = fixture(t);
  f.screens.ending.backgroundImagePath = '/assets/ending/ENDING-bg.png';
  f.save();
  assert.match(f.run(1), /wrong case.*ending-bg.png/);
});

test('reports empty images, missing timer symbols and missing scenes together', t => {
  const f = fixture(t);
  f.put(join(f.assets, 'live/live-bg.png'), '');
  rmSync(join(f.assets, 'starting/timer_assets/gold/colon.png'));
  delete f.screens.ending;
  f.save();
  const out = f.run(1);
  assert.match(out, /empty file/);
  assert.match(out, /colon.png/);
  assert.match(out, /ending.*missing scene/);
  assert.match(out, /3 errors/);
});

test('supports encoded spaces, cache queries and URL fragments', t => {
  const f = fixture(t);
  f.put(join(f.assets, 'live/preview file.png'), pixel);
  f.screens.live.previewImagePath = '/assets/live/preview%20file.png?v=456#preview';
  f.save();
  assert.match(f.run(0), /17\/17/);
});

test('rejects paths outside the asset tree and invalid encodings', t => {
  const f = fixture(t);
  f.screens.live.previewImagePath = '/assets/%2e%2e/file.png';
  f.screens.brb.previewImagePath = '/assets/brb/%2Ffile.png';
  f.screens.ending.previewImagePath = '/assets/ending/%ZZ.png';
  f.screens.starting.previewImagePath = '/some/other/location.png';
  f.save();
  assert.match(f.run(1), /4 errors/);
});

test('skips external URLs without disclosing their content and fails strict mode', t => {
  const f = fixture(t);
  f.qr.imagePath = 'https://example.invalid/private.png?key=private';
  f.save();
  assert.doesNotMatch(f.run(0), /private/);
  assert.match(f.run(1, '--strict'), /remote or inline image skipped/);
});

test('requires a real asset directory and supports a custom public folder', t => {
  const f = fixture(t);
  f.run(2, '--public-dir', f.assets);
  f.run(0, '--public-dir', dirname(f.assets));
});

test('rejects symbolic links inside assets', { skip: process.platform === 'win32' }, t => {
  const f = fixture(t);
  symlinkSync(f.bundled, join(f.assets, 'live/link.png'));
  f.screens.live.previewImagePath = '/assets/live/link.png';
  f.save();
  assert.match(f.run(1), /symbolic link/);
});
