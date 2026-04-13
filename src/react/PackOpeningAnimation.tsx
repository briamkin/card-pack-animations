import { useState, useEffect, useCallback, type ReactNode } from 'react';
import type { PackAnimationTier, AnimationPhase, PhaseTiming, PackInfo } from '../core/types';
import { PACK_TIMING } from '../core/timing';

export interface RendererProps {
  phase: AnimationPhase;
  timing: PhaseTiming;
  pack: PackInfo;
  elapsed: number;
}

export interface PackOpeningAnimationProps {
  tier: PackAnimationTier;
  pack: PackInfo;
  onComplete: () => void;
  renderer: (props: RendererProps) => ReactNode;
  skipButtonStyle?: React.CSSProperties;
}

const PHASE_ORDER: AnimationPhase[] = ['display', 'glow', 'lightning', 'burst', 'reveal'];

export default function PackOpeningAnimation({
  tier, pack, onComplete, renderer, skipButtonStyle,
}: PackOpeningAnimationProps) {
  const [phase, setPhase] = useState<AnimationPhase>('display');
  const [elapsed, setElapsed] = useState(0);
  const timing = PACK_TIMING[tier];

  useEffect(() => {
    if (phase === 'reveal' || phase === 'done') return;
    const phaseDuration = timing[phase as keyof PhaseTiming];
    if (phaseDuration === undefined) return;

    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const dt = now - start;
      setElapsed(dt);
      if (dt >= phaseDuration) {
        const idx = PHASE_ORDER.indexOf(phase);
        const next = PHASE_ORDER[idx + 1];
        if (next === 'reveal') { setPhase('reveal'); onComplete(); }
        else if (next) { setPhase(next); setElapsed(0); }
      } else { raf = requestAnimationFrame(tick); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, timing, onComplete]);

  const handleSkip = useCallback(() => { setPhase('reveal'); onComplete(); }, [onComplete]);

  return (
    <div onClick={handleSkip} style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(0,0,0,0.9)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    }} role="dialog" aria-modal="true">
      {renderer({ phase, timing, pack, elapsed })}
      <button onClick={(e) => { e.stopPropagation(); handleSkip(); }} style={{
        position: 'absolute', bottom: '16px', right: '16px',
        fontSize: '11px', opacity: 0.6, background: 'none', border: 'none',
        color: '#888', cursor: 'pointer', ...skipButtonStyle,
      }}>SKIP</button>
    </div>
  );
}
