import { useRef, useEffect, useCallback, useState } from 'react';
import gsap from 'gsap';
import type { PackColorScheme } from '../core/types';
import { createRipTimeline, type RipController } from '../core/ripTimeline';
import { PackSlice, CARD_W, CARD_H, SLICES } from './PackModel';

export interface PackRipProps {
  onComplete: () => void;
  colors?: PackColorScheme;
  autoRipDelay?: number;
  logoUrl?: string;
  logoEmoji?: string;
  packName?: string;
}

export default function PackRip({ onComplete, colors, autoRipDelay, logoUrl, logoEmoji, packName }: PackRipProps) {
  const sliceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<RipController | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !wrapperRef.current) return;
    const slices = sliceRefs.current.filter(Boolean) as HTMLDivElement[];
    if (slices.length === 0) return;

    const ctrl = createRipTimeline(gsap, {
      slices,
      wrapper: wrapperRef.current,
    }, { colors, autoRipDelay, onComplete });
    controllerRef.current = ctrl;

    return () => { ctrl.destroy(); };
  }, [mounted, colors, autoRipDelay, onComplete]);

  const handleClick = useCallback(() => {
    controllerRef.current?.triggerRip();
  }, []);

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      perspective: '800px', overflow: 'hidden', position: 'relative',
    }}>
      <div
        ref={wrapperRef}
        onClick={handleClick}
        style={{
          width: CARD_W, height: CARD_H,
          position: 'relative', transformStyle: 'preserve-3d',
          zIndex: 1, cursor: 'pointer',
        }}
      >
        {Array.from({ length: SLICES }, (_, i) => (
          <PackSlice key={i} index={i}
            sliceRef={(el) => { sliceRefs.current[i] = el; }}
            colors={colors} logoUrl={logoUrl} logoEmoji={logoEmoji} packName={packName}
          />
        ))}
      </div>
    </div>
  );
}
