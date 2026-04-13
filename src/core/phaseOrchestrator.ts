import type { PackAnimationTier, AnimationPhase, PhaseTiming } from './types';
import { PACK_TIMING } from './timing';

export interface PhaseCallbacks {
  onPhaseChange?: (phase: AnimationPhase, elapsed: number) => void;
  onComplete?: () => void;
}

export interface PhaseController {
  start: () => void;
  getPhase: () => AnimationPhase;
  getElapsed: () => number;
  destroy: () => void;
}

const PHASE_ORDER: AnimationPhase[] = ['display', 'glow', 'lightning', 'burst', 'reveal'];

export function createPhaseOrchestrator(
  tier: PackAnimationTier,
  callbacks?: PhaseCallbacks,
): PhaseController {
  const timing = PACK_TIMING[tier];
  let phase: AnimationPhase = 'idle';
  let elapsed = 0;
  let rafId = 0;
  let destroyed = false;

  function tick(startTime: number) {
    if (destroyed || phase === 'reveal' || phase === 'done') return;

    const now = performance.now();
    elapsed = now - startTime;

    const phaseDuration = timing[phase as keyof PhaseTiming];
    if (phaseDuration === undefined) return;

    callbacks?.onPhaseChange?.(phase, elapsed);

    if (elapsed >= phaseDuration) {
      const idx = PHASE_ORDER.indexOf(phase);
      const next = PHASE_ORDER[idx + 1];
      if (next === 'reveal') {
        phase = 'reveal';
        callbacks?.onPhaseChange?.(phase, 0);
        callbacks?.onComplete?.();
        return;
      } else if (next) {
        phase = next;
        elapsed = 0;
        callbacks?.onPhaseChange?.(phase, 0);
        rafId = requestAnimationFrame(() => tick(performance.now()));
        return;
      }
    }

    rafId = requestAnimationFrame(() => tick(startTime));
  }

  return {
    start() {
      if (phase !== 'idle') return;
      phase = 'display';
      elapsed = 0;
      callbacks?.onPhaseChange?.(phase, 0);
      rafId = requestAnimationFrame(() => tick(performance.now()));
    },
    getPhase() { return phase; },
    getElapsed() { return elapsed; },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
    },
  };
}
