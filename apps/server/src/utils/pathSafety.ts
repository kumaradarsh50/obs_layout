import path from 'node:path';
import { HttpError } from '../types/api.types.js';

export function resolveInside(rootPath: string, ...segments: string[]) {
  const resolvedRoot = path.resolve(rootPath);
  const resolvedPath = path.resolve(resolvedRoot, ...segments);
  const relativePath = path.relative(resolvedRoot, resolvedPath);

  if (
    relativePath.startsWith('..') ||
    path.isAbsolute(relativePath) ||
    relativePath === ''
  ) {
    throw new HttpError(400, 'Unsafe asset path was rejected.');
  }

  return resolvedPath;
}

export function toPublicAssetPath(assetsRoot: string, filePath: string) {
  const relativePath = path.relative(assetsRoot, filePath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new HttpError(400, 'Asset path is outside the public assets folder.');
  }

  return `/assets/${relativePath.split(path.sep).join('/')}`;
}
