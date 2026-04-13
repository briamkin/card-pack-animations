import { describe, it, expect } from 'vitest';
import { PACK_TIMING } from '../core/timing';
import { PACK_COLORS, RIP_COLORS, DEFAULT_COLORS } from '../core/colors';

describe('PACK_TIMING', () => {
  it('has entries for all four tiers', () => {
    expect(Object.keys(PACK_TIMING)).toEqual(['common', 'uncommon', 'rare', 'premium']);
  });
  it('premium tier has longer durations than common', () => {
    expect(PACK_TIMING.premium.display).toBeGreaterThan(PACK_TIMING.common.display);
    expect(PACK_TIMING.premium.lightning).toBeGreaterThan(PACK_TIMING.common.lightning);
  });
});

describe('PACK_COLORS', () => {
  it('has entries for all four tiers', () => {
    expect(Object.keys(PACK_COLORS)).toEqual(['common', 'uncommon', 'rare', 'premium']);
  });
  it('each scheme has all required color keys', () => {
    const keys = ['face', 'faceDark', 'crimp', 'crimpDark', 'edge', 'edgeDark', 'text', 'glow'];
    for (const tier of Object.values(PACK_COLORS)) {
      for (const key of keys) {
        expect(tier).toHaveProperty(key);
        expect(typeof (tier as unknown as Record<string, string>)[key]).toBe('string');
      }
    }
  });
});

describe('RIP_COLORS', () => {
  it('has bronze, silver, gold, diamond entries', () => {
    expect(Object.keys(RIP_COLORS)).toEqual(['bronze_spot', 'silver_spot', 'gold_spot', 'diamond_spot']);
  });
});

describe('DEFAULT_COLORS', () => {
  it('is a valid PackColorScheme', () => {
    expect(DEFAULT_COLORS.face).toBeDefined();
    expect(DEFAULT_COLORS.glow).toBeDefined();
  });
});
