import { describe, expect, it } from 'vitest';
import { formatTime, getTimeParts } from './formatTime';

describe('formatTime', () => {
  it('formats seconds as HH:MM:SS', () => {
    expect(formatTime(610)).toBe('00:10:10');
  });

  it('clamps negative values to zero', () => {
    expect(getTimeParts(-10)).toEqual({
      hours: '00',
      minutes: '00',
      seconds: '00',
    });
  });
});
