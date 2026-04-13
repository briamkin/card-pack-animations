import { describe, it, expect } from 'vitest';
import { CARD_W, CARD_H, CARD_D, SLICES, SLICE_H, getPouch, getSliceTransform } from '../core/sliceGeometry';

describe('constants', () => {
  it('has correct card dimensions', () => {
    expect(CARD_W).toBe(180);
    expect(CARD_H).toBe(280);
    expect(CARD_D).toBe(20);
    expect(SLICES).toBe(48);
    expect(SLICE_H).toBeCloseTo(280 / 48);
  });
});

describe('getPouch', () => {
  it('returns max bulge at center (t=0.5)', () => {
    const center = getPouch(0.5);
    const edge = getPouch(0);
    expect(center).toBeGreaterThan(edge);
    expect(center).toBeCloseTo(12, 0);
  });
  it('is symmetric around center', () => {
    expect(getPouch(0.2)).toBeCloseTo(getPouch(0.8), 5);
  });
  it('returns 0 or near 0 at edges', () => {
    expect(getPouch(0)).toBeLessThan(1);
    expect(getPouch(1)).toBeLessThan(1);
  });
});

describe('getSliceTransform', () => {
  it('marks top slices as crimp', () => {
    expect(getSliceTransform(0, 0, 0).isCrimp).toBe(true);
  });
  it('marks bottom slices as crimp', () => {
    expect(getSliceTransform(SLICES - 1, 0, 0).isCrimp).toBe(true);
  });
  it('marks middle slices as not crimp', () => {
    expect(getSliceTransform(Math.floor(SLICES / 2), 0, 0).isCrimp).toBe(false);
  });
  it('returns translateY based on index', () => {
    expect(getSliceTransform(10, 0, 0).translateY).toBeCloseTo(10 * SLICE_H);
  });
});
