import { describe, expect, it } from 'vitest';
import { resolveInside, toPublicAssetPath } from './pathSafety.js';

describe('pathSafety', () => {
  it('rejects traversal outside the root', () => {
    expect(() => resolveInside('/safe/root', '..', 'secret.png')).toThrow();
  });

  it('converts a safe asset path to a public URL path', () => {
    expect(toPublicAssetPath('/safe/root/assets', '/safe/root/assets/live/bg.png')).toBe(
      '/assets/live/bg.png',
    );
  });
});
