import { useMemo } from 'react';
import type { AnimationPhase, PhaseTiming, PackInfo } from '../core/types';

export interface PackCSSProps {
  phase: AnimationPhase;
  timing: PhaseTiming;
  pack: PackInfo;
  elapsed: number;
}

function generateLightningPath(seed: number): string {
  const points: string[] = [];
  let x = 50;
  let y = 0;
  points.push(`M ${x} ${y}`);
  const segments = 6 + (seed % 4);
  for (let i = 0; i < segments; i++) {
    x += ((seed * (i + 1) * 17) % 60) - 30;
    y += 100 / segments;
    x = Math.max(10, Math.min(90, x));
    points.push(`L ${x} ${y}`);
  }
  return points.join(' ');
}

function generateBurstParticles(count: number): { angle: number; distance: number; size: number; delay: number }[] {
  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      angle: (360 / count) * i + (Math.random() * 20 - 10),
      distance: 100 + Math.random() * 200,
      size: 3 + Math.random() * 6,
      delay: Math.random() * 0.15,
    });
  }
  return particles;
}

function generateEnergyParticles(count: number): { x: number; y: number; delay: number; duration: number }[] {
  const particles = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 / count) * i;
    const dist = 120 + Math.random() * 80;
    particles.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      delay: Math.random() * 1.5,
      duration: 1 + Math.random() * 0.5,
    });
  }
  return particles;
}

export default function PackCSS({ phase, timing, pack, elapsed }: PackCSSProps) {
  const lightningPaths = useMemo(() => [
    generateLightningPath(1), generateLightningPath(7),
    generateLightningPath(13), generateLightningPath(19),
  ], []);
  const burstParticles = useMemo(() => generateBurstParticles(30), []);
  const energyParticles = useMemo(() => generateEnergyParticles(16), []);

  const isGlowing = phase === 'glow' || phase === 'lightning' || phase === 'burst';
  const isLightning = phase === 'lightning' || phase === 'burst';
  const isBurst = phase === 'burst';
  const showPack = phase !== 'burst' || elapsed < timing.burst * 0.5;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '60vh', position: 'relative', overflow: 'hidden',
    }}>
      {phase === 'glow' && energyParticles.map((p, i) => (
        <div key={`energy-${i}`} style={{
          position: 'absolute', width: '4px', height: '4px', borderRadius: '50%',
          background: '#ffcc00', boxShadow: '0 0 6px #ffcc00',
          '--start-x': `${p.x}px`, '--start-y': `${p.y}px`,
          animation: `energyGather ${p.duration}s ease-in ${p.delay}s infinite`,
        } as React.CSSProperties} />
      ))}

      {showPack && (
        <div style={{ position: 'relative', width: '180px', height: '260px' }}>
          {isGlowing && (
            <div style={{
              position: 'absolute', inset: '-20px', borderRadius: '16px',
              background: 'conic-gradient(from 0deg, transparent, rgba(255,200,0,0.6), transparent, rgba(255,100,0,0.4), transparent)',
              animation: `lightRing ${isLightning ? '0.5s' : '2s'} linear infinite`,
              filter: 'blur(8px)', zIndex: 0,
            }} />
          )}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
            overflow: 'hidden', zIndex: 2,
            animation: isLightning ? `stretchTop ${timing.lightning}ms ease-in-out forwards` : undefined,
          }}>
            <div style={{
              width: '180px', height: '260px',
              background: 'linear-gradient(145deg, #1a0a30 0%, #2a1050 40%, #1a0a30 100%)',
              borderRadius: '12px', border: '2px solid rgba(255,200,0,0.3)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px',
              ...(phase === 'display' ? {
                animation: `packEntrance ${timing.display}ms ease-out forwards`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              } : isGlowing ? {
                animation: 'glowPulse 1s ease-in-out infinite',
              } : { boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }),
            }}>
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '12px',
                background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.08) 30%, rgba(255,200,0,0.12) 40%, rgba(100,200,255,0.08) 50%, transparent 60%)',
                backgroundSize: '200% 100%', animation: 'packShimmer 3s linear infinite',
                pointerEvents: 'none', zIndex: 3,
              }} />
              {pack.logoUrl ? (
                <img src={pack.logoUrl} alt={pack.name} style={{ width: '100px', height: '100px', objectFit: 'contain', opacity: 0.9 }} />
              ) : (
                <span style={{ fontSize: '70px', opacity: 0.9 }}>{pack.logoEmoji || '🃏'}</span>
              )}
              <div style={{
                fontFamily: "'Press Start 2P', monospace", fontSize: '9px', color: '#ffcc00',
                textAlign: 'center', textShadow: '0 0 8px rgba(255,200,0,0.5)', padding: '0 12px', lineHeight: '1.4',
              }}>{pack.name}</div>
            </div>
          </div>
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
            overflow: 'hidden', zIndex: 2,
            animation: isLightning ? `stretchBottom ${timing.lightning}ms ease-in-out forwards` : undefined,
          }}>
            <div style={{
              width: '180px', height: '260px', position: 'absolute', bottom: 0,
              background: 'linear-gradient(145deg, #1a0a30 0%, #2a1050 40%, #1a0a30 100%)',
              borderRadius: '12px', border: '2px solid rgba(255,200,0,0.3)',
            }}>
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '12px',
                background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.08) 30%, rgba(255,200,0,0.12) 40%, rgba(100,200,255,0.08) 50%, transparent 60%)',
                backgroundSize: '200% 100%', animation: 'packShimmer 3s linear infinite', pointerEvents: 'none',
              }} />
            </div>
          </div>
          {isLightning && (
            <div style={{
              position: 'absolute', left: '10%', right: '10%', top: '50%',
              transform: 'translateY(-50%)', height: '4px',
              background: 'linear-gradient(90deg, transparent, #fff, #ffcc00, #fff, transparent)',
              boxShadow: '0 0 15px #ffcc00, 0 0 30px rgba(255,200,0,0.5)',
              animation: `crackGlow ${timing.lightning * 0.5}ms ease-out forwards`, zIndex: 5,
            }} />
          )}
          {isLightning && lightningPaths.map((path, i) => (
            <svg key={`lightning-${i}`} viewBox="0 0 100 100" style={{
              position: 'absolute', inset: '-20px', width: 'calc(100% + 40px)', height: 'calc(100% + 40px)',
              zIndex: 4, animation: `lightningFlash 0.3s ease-out ${i * 0.15}s infinite`,
              filter: 'drop-shadow(0 0 4px #88ccff)',
            }}>
              <path d={path} stroke="#88ccff" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          ))}
        </div>
      )}

      {isBurst && (
        <div style={{
          position: 'absolute', width: '100px', height: '100px', borderRadius: '50%',
          background: 'radial-gradient(circle, #fff 0%, #ffcc00 30%, transparent 70%)',
          animation: `burstFlash ${timing.burst}ms ease-out forwards`, zIndex: 10,
        }} />
      )}
      {isBurst && burstParticles.map((p, i) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * p.distance;
        const ty = Math.sin(rad) * p.distance;
        return (
          <div key={`burst-${i}`} style={{
            position: 'absolute', width: `${p.size}px`, height: `${p.size}px`, borderRadius: '50%',
            background: i % 3 === 0 ? '#ffcc00' : i % 3 === 1 ? '#88ccff' : '#fff',
            boxShadow: `0 0 4px ${i % 3 === 0 ? '#ffcc00' : '#88ccff'}`,
            animation: `burstParticle ${timing.burst}ms ease-out ${p.delay}s forwards`,
            transform: `translate(${tx}px, ${ty}px) scale(0)`, zIndex: 11,
          }} />
        );
      })}
    </div>
  );
}
