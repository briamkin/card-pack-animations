import type { PackAnimationTier, PhaseTiming } from './types';

export const PACK_TIMING: Record<PackAnimationTier, PhaseTiming> = {
  common:   { display: 500,  glow: 500,  lightning: 1000, burst: 300 },
  uncommon: { display: 700,  glow: 800,  lightning: 1500, burst: 500 },
  rare:     { display: 1000, glow: 2000, lightning: 3000, burst: 800 },
  premium:  { display: 1200, glow: 2500, lightning: 4500, burst: 800 },
};
