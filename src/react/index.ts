export { PackSlice, CARD_W, CARD_H, CARD_D, SLICES, SLICE_H } from './PackModel';
export type { PackSliceProps } from './PackModel';
export { default as PackRip } from './PackRip';
export type { PackRipProps } from './PackRip';
export { default as PackTwist } from './PackTwist';
export type { PackTwistProps } from './PackTwist';
export { default as PackCSS } from './PackCSS';
export type { PackCSSProps } from './PackCSS';
export { default as PackWebGL } from './PackWebGL';
export type { PackWebGLProps } from './PackWebGL';
export { default as PackOpeningAnimation } from './PackOpeningAnimation';
export type { PackOpeningAnimationProps, RendererProps } from './PackOpeningAnimation';

// Re-export core for convenience
export type {
  PackAnimationTier,
  AnimationPhase,
  PhaseTiming,
  PackColorScheme,
  PackInfo,
} from '../core/types';
export { PACK_TIMING } from '../core/timing';
export { PACK_COLORS, RIP_COLORS, DEFAULT_COLORS } from '../core/colors';
