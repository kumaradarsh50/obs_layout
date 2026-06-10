export function withCacheBust(assetPath: string, cacheBust?: number) {
  if (!cacheBust) {
    return assetPath;
  }

  const separator = assetPath.includes('?') ? '&' : '?';
  return `${assetPath}${separator}v=${cacheBust}`;
}

export function stripCacheBust(assetPath: string) {
  return assetPath.split('?')[0] ?? assetPath;
}
