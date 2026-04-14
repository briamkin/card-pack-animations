import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import type { PackColorScheme } from '../core/types';
import { createTwistTimeline, type TwistController } from '../core/twistTimeline';
import { PackSlice, CARD_W, CARD_H, SLICES } from './PackModel';

export interface PackTwistProps {
  tier: 'rare' | 'premium';
  onComplete: () => void;
  colors?: PackColorScheme;
  logoUrl?: string;
  logoEmoji?: string;
  packName?: string;
}

export default function PackTwist({ tier, onComplete, colors, logoUrl, logoEmoji, packName }: PackTwistProps) {
  const sliceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<TwistController | null>(null);

  useEffect(() => {
    const slices = sliceRefs.current.filter(Boolean) as HTMLDivElement[];
    if (slices.length === 0 || !wrapperRef.current || !glowRef.current || !burstRef.current || !lightningRef.current) return;

    const ctrl = createTwistTimeline(gsap, {
      slices, wrapper: wrapperRef.current,
      glowOverlay: glowRef.current, burstOverlay: burstRef.current,
      lightningCanvas: lightningRef.current,
    }, { tier, colors, onComplete });
    controllerRef.current = ctrl;

    return () => { ctrl.destroy(); };
  }, [tier, onComplete, colors]);

  const handleSkip = useCallback(() => {
    controllerRef.current?.skip();
  }, []);

  return (
    <div onClick={handleSkip} style={{
      width: '100%', height: '100%', background: 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      perspective: '800px', overflow: 'hidden', position: 'relative', cursor: 'pointer',
    }}>
      <div ref={glowRef} style={{
        position: 'absolute', width: 60, height: 60, borderRadius: '50%',
        opacity: 0, zIndex: 0, pointerEvents: 'none',
      }} />
      <canvas ref={lightningRef} style={{
        position: 'absolute', width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
      }} />
      <div ref={burstRef} style={{
        position: 'absolute', width: '100px', height: '100px', borderRadius: '50%',
        background: 'radial-gradient(circle, #fff 0%, rgba(255,255,255,0.9) 20%, rgba(255,200,0,0.6) 50%, transparent 70%)',
        opacity: 0, zIndex: 20, pointerEvents: 'none',
      }} />
      <div ref={wrapperRef} style={{
        width: CARD_W, height: CARD_H, position: 'relative',
        transformStyle: 'preserve-3d', zIndex: 1,
      }}>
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
