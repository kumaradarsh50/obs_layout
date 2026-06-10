import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './env.js';

const repoRoot = fileURLToPath(new URL('../../../../', import.meta.url));
const serverRoot = path.join(repoRoot, 'apps/server');
const serverSourceDataDir = path.join(serverRoot, 'src/data');

function resolveWebPublicDir() {
  if (env.webPublicDir) {
    return path.isAbsolute(env.webPublicDir)
      ? env.webPublicDir
      : path.resolve(repoRoot, env.webPublicDir);
  }

  return path.join(repoRoot, 'apps/web/public');
}

const webPublicDir = resolveWebPublicDir();
const assetsRoot = path.join(webPublicDir, 'assets');

export const paths = {
  repoRoot,
  serverRoot,
  serverDataDir: serverSourceDataDir,
  publishedDataDir: path.join(serverSourceDataDir, 'published'),
  usersDataDir: path.join(serverSourceDataDir, 'users'),
  overlayConfigFile: path.join(serverSourceDataDir, 'overlay-config.json'),
  webPublicDir,
  assetsRoot,
  backupsDir: path.join(assetsRoot, 'backups'),
};

export function resolveUserOverlayConfigFile(userId: string) {
  return path.join(paths.usersDataDir, userId, 'overlay-config.json');
}
