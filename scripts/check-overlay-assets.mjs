// SPDX-License-Identifier: MIT
// Run before publishing a scene or switching OBS to a new set of images.
import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dataDir = join(root, 'apps/server/src/data');
const draftFile = join(dataDir, 'users/admin/overlay-config.json');
const publishedFile = join(dataDir, 'published/miss-evil-live.json');
const sceneIds = ['starting', 'live', 'brb', 'ending'];
const timerDirectory = '/assets/starting/timer_assets/gold';

const help = `Check the local images used by OBS overlays. No server is needed.

  node scripts/check-overlay-assets.mjs [--published | --config FILE] [--strict]
                                       [--public-dir DIR]

  Default        Check the saved admin draft, or the bundled config on a fresh clone.
  --published    Check the last file published for miss-evil-live.
  --config FILE  Check a specific draft or published JSON file.
  --public-dir   Directory containing assets/ (default apps/web/public).
  --strict       Fail on warnings as well as errors.
  --help         Print these options.

Exit 0 = passed, 1 = asset or scene problems, 2 = setup or input error.`;

function readScreens(options) {
  if (options.published && options.config !== undefined) {
    throw new Error('Choose either --published or --config.');
  }
  let file;
  if (options.config !== undefined) {
    if (!options.config.trim()) throw new Error('Supply a file after --config.');
    file = resolve(options.config);
  } else if (options.published) {
    file = publishedFile;
  } else {
    // Never silently skip a broken draft in favour of the bundled file.
    file = lstatSync(draftFile, { throwIfNoEntry: false })
      ? draftFile
      : join(dataDir, 'overlay-config.json');
  }

  const label = relative(root, file);
  let input;
  try {
    input = readFileSync(file, 'utf8');
  } catch (error) {
    const hint = options.published ? ' Publish from /control first.' : '';
    throw new Error(`Cannot read ${label} (${error.code}).${hint}`);
  }
  let json;
  try {
    json = JSON.parse(input.replace(/^\uFEFF/, ''));
  } catch {
    throw new Error(`Invalid JSON in ${label}. Check the file before continuing.`);
  }
  const screens = (json?.config ?? json)?.screens;
  if (!screens || typeof screens !== 'object' || Array.isArray(screens)) {
    throw new Error(`Expected screens or config.screens in ${label}.`);
  }
  console.log(`Checking ${label}`);
  return screens;
}

// Match exact spelling even on a case-insensitive Mac. Reject links inside
// the asset tree so a path in imported JSON cannot redirect the check.
function inspectFile(assets, segments) {
  let dir = assets;
  for (const [index, name] of segments.entries()) {
    const names = readdirSync(dir);
    if (!names.includes(name)) {
      const match = names.find(item => item.toLowerCase() === name.toLowerCase());
      return match ? `wrong case, disk has ${JSON.stringify(match)}` : 'missing';
    }
    dir = join(dir, name);
    const info = lstatSync(dir);
    if (info.isSymbolicLink()) return 'symbolic link inside the asset directory';
    if (index < segments.length - 1) {
      if (!info.isDirectory()) return 'expected a directory';
    } else {
      if (!info.isFile()) return 'expected a regular file';
      if (!info.size) return 'empty file';
    }
  }
}

function checkScenes(screens, assets) {
  let errors = 0;
  let warnings = 0;
  const files = new Map();

  function report(label, message, warning = false) {
    if (warning) warnings++;
    else errors++;
    console.log(`${warning ? 'WARN' : 'ERROR'}  ${label} — ${message}`);
  }

  function image(label, url) {
    if (typeof url !== 'string' || !url.trim()) {
      report(label, 'no image path');
      return;
    }
    if (/^(?:https?:)?\/\//i.test(url) || /^data:/i.test(url)) {
      report(label, 'remote or inline image skipped', true);
      return;
    }
    // Replacement uploads add ?v= timestamps. Do not print query strings.
    const path = url.split(/[?#]/, 1)[0];
    if (!path.startsWith('/assets/')) {
      report(label, 'expected a local /assets/ URL');
      return;
    }
    let parts;
    try {
      parts = path.slice('/assets/'.length).split('/').map(decodeURIComponent);
    } catch {
      report(label, 'invalid URL encoding');
      return;
    }
    if (parts.some(p => !p || p === '.' || p === '..' || /[\\/:\p{Cc}]/u.test(p))) {
      report(label, 'invalid path under /assets/');
      return;
    }
    const key = parts.join('/');
    if (!files.has(key)) {
      let problem;
      try {
        problem = inspectFile(assets, parts);
      } catch (error) {
        problem = `cannot inspect file (${error.code ?? 'unknown error'})`;
      }
      files.set(key, { labels: [], problem });
    }
    const entry = files.get(key);
    entry.labels.push(label);
  }

  for (const id of sceneIds) {
    const scene = screens[id];
    if (scene?.id !== id) {
      report(id, 'missing scene or incorrect id');
      continue;
    }
    image(`${id} background`, scene.backgroundImagePath);
    if (scene.previewImagePath && scene.previewImagePath !== scene.backgroundImagePath) {
      image(`${id} preview`, scene.previewImagePath);
    }
    if (id === 'live') {
      const qr = scene.imageSlots?.qr;
      if (!qr || typeof qr !== 'object' || Array.isArray(qr)) {
        report('live QR', 'missing imageSlots.qr');
      } else if (qr.visible !== false) {
        image('live QR', qr.imagePath || '/assets/live/qr-placeholder.png');
      }
    }
  }

  // Both countdowns fall back to text if a digit image fails to load.
  for (const digit of [...'0123456789', 'colon']) {
    image('starting/brb timer (text fallback)', `${timerDirectory}/${digit}.png`);
  }
  let found = 0;
  for (const [key, item] of files) {
    if (item.problem) {
      report(item.labels.join(', '), `${JSON.stringify('/assets/' + key)} — ${item.problem}`);
    } else {
      found++;
    }
  }
  console.log(`${found}/${files.size} local files present. ${errors} errors, ${warnings} warnings.`);
  return { errors, warnings };
}

function main() {
  const { values } = parseArgs({
    options: {
      published: { type: 'boolean' },
      config: { type: 'string' },
      'public-dir': { type: 'string' },
      strict: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    console.log(help);
    return 0;
  }
  if (values['public-dir'] !== undefined && !values['public-dir'].trim()) {
    throw new Error('Supply a directory after --public-dir.');
  }
  const publicDir = values['public-dir'] !== undefined
    ? resolve(values['public-dir'])
    : resolve(root, process.env.OVERLAY_WEB_PUBLIC_DIR || 'apps/web/public');
  const assets = join(publicDir, 'assets');
  const screens = readScreens(values);
  if (!lstatSync(assets, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error('No local assets directory. Set --public-dir to the folder containing assets/.');
  }
  const { errors, warnings } = checkScenes(screens, assets);
  return errors || (values.strict && warnings) ? 1 : 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`Cannot check overlay assets. ${error.message}`);
  process.exitCode = 2;
}
