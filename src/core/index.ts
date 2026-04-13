export type {
  PackAnimationTier,
  AnimationPhase,
  PhaseTiming,
  PackColorScheme,
  PackInfo,
} from './types';
export { PACK_TIMING } from './timing';
export { PACK_COLORS, RIP_COLORS, DEFAULT_COLORS } from './colors';
export {
  CARD_W, CARD_H, CARD_D, SLICES, SLICE_H,
  getPouch, getSliceTransform,
  type SliceTransform,
} from './sliceGeometry';
export { createRipTimeline, type RipElements, type RipOptions, type RipController } from './ripTimeline';
export { createPhaseOrchestrator, type PhaseCallbacks, type PhaseController } from './phaseOrchestrator';
