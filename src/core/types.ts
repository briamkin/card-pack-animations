/** Animation tier — controls timing, colors, and visual intensity */
export type PackAnimationTier = 'common' | 'uncommon' | 'rare' | 'premium';

/** Phase progression for the phase-based renderers (PackCSS, PackWebGL) */
export type AnimationPhase = 'idle' | 'display' | 'glow' | 'lightning' | 'burst' | 'reveal' | 'done';

/** Duration (ms) for each phase at a given tier */
export interface PhaseTiming {
  display: number;
  glow: number;
  lightning: number;
  burst: number;
}

/** Color palette for a pack — used by both core timelines and React renderers */
export interface PackColorScheme {
  face: string;
  faceDark: string;
  crimp: string;
  crimpDark: string;
  edge: string;
  edgeDark: string;
  text: string;
  glow: string;
}

/** Pack metadata for display */
export interface PackInfo {
  name: string;
  logoUrl?: string;
  logoEmoji?: string;
}
