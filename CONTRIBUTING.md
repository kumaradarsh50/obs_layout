# Contributing to obs_layout

A useful first check is to make sure a new OBS setup can find the images it
needs. You can do this from a fresh checkout with Node.js 22 or newer. The
checker runs locally, reads files only, and needs no npm install or server.

## Check a scene before going live

From the repository root, run

```sh
node scripts/check-overlay-assets.mjs
```

The checker reads your saved admin draft in
`apps/server/src/data/users/admin/overlay-config.json`. On a fresh checkout
it reads [the bundled config](apps/server/src/data/overlay-config.json).
It checks all four backgrounds, any separate previews, the visible Live QR
image and the eleven countdown images used by Starting and BRB.

The saved configuration determines the filenames. For example, the bundled
Live scene uses `/assets/live/live-bg.png`. Another PNG in the same folder
will only appear if the scene points to it. A suffix such as `?v=123` is a
cache key and is ignored when looking up the file.

| To check | Run from the repository root |
| --- | --- |
| Last local publish, after using Publish in the control panel | `node scripts/check-overlay-assets.mjs --published` |
| Bundled config even if you have a local draft | `node scripts/check-overlay-assets.mjs --config apps/server/src/data/overlay-config.json` |
| A different local folder that contains `assets/` | `node scripts/check-overlay-assets.mjs --public-dir "my public folder"` |
| All options | `node scripts/check-overlay-assets.mjs --help` |

The checker uses `apps/web/public` by default. If the server uses a custom
folder, pass `--public-dir` or export `OVERLAY_WEB_PUBLIC_DIR` in your shell.
The checker does not load your .env files. Relative command-line paths
start at your current directory. A relative environment path starts at the
repository root.

## Fix a failed check

- **Missing or empty file.** Restore the named file using your own image,
  or update the scene in `/control` and save it. Run the checker again.
- **Wrong case.** Match the exact filename and directory spelling. A
  difference that works on your Mac can break on a Linux machine.
- **Missing digit or colon.** Restore the named PNG under
  `apps/web/public/assets/starting/timer_assets/gold/`. The app can fall
  back to text, but the intended countdown design will be missing.
- **Remote or inline image.** Verify it in OBS yourself. The checker never
  downloads images. Use `--strict` to make warnings fail the command.
- **Draft passes but published files fail.** Compare the two reports.
  Preview your saved changes before publishing again.

Exit code 0 means all required local files were found and nonempty. Exit code
1 indicates a scene or asset failure, including warnings in strict mode.
Exit code 2 means the check could not run. The tool checks local files only.
It does not decode images, inspect the database or verify browser rendering.

## Test and submit changes

Run the asset checks and their tests before sending a change.

```sh
node scripts/check-overlay-assets.mjs --config apps/server/src/data/overlay-config.json --strict
node --test scripts/check-overlay-assets.test.mjs
```

The tests create a temporary project and clean it up afterwards. They leave
your local scenes untouched. If you change the image paths, QR fallback,
draft format or countdown renderer, update the checker and tests together.

For changes to the app, follow the [setup instructions](README.md#setup),
then run the project checks.

```sh
npm run check
npm run test
```

For a visual change, preview the affected route in OBS at 1920 × 1080.
Include the route, the steps to reproduce the issue and the checks you ran
in your pull request. A screenshot with your own sample artwork helps.

Use synthetic test data. Leave out private QR codes, personal images, stream
keys, .env files, user drafts and backups. Check [the licensing notes](LICENSING.md)
before reusing or contributing media.
