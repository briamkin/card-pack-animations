import React, { useState, useCallback } from 'react';
import { PackRip, PackTwist, PackCSS, PackOpeningAnimation, PACK_COLORS, RIP_COLORS } from '../src/react';
import type { PackAnimationTier, PackColorScheme } from '../src/core/types';
import '../src/react/styles.css';

const FONT = "'Press Start 2P', monospace";

const PACK_TIERS: PackAnimationTier[] = ['common', 'uncommon', 'rare', 'premium'];
const TIER_LABELS: Record<PackAnimationTier, string> = {
  common: 'COMMON',
  uncommon: 'UNCOMMON',
  rare: 'RARE',
  premium: 'PREMIUM',
};

const RIP_KEYS = Object.keys(RIP_COLORS);
const RIP_LABELS: Record<string, string> = {
  bronze_spot: 'BRONZE',
  silver_spot: 'SILVER',
  gold_spot: 'GOLD',
  diamond_spot: 'DIAMOND',
};

type ColorMode = { type: 'pack'; tier: PackAnimationTier } | { type: 'rip'; key: string };

function getColors(mode: ColorMode): PackColorScheme {
  if (mode.type === 'pack') return PACK_COLORS[mode.tier];
  return RIP_COLORS[mode.key];
}

function getSwatchColor(mode: ColorMode): string {
  const c = getColors(mode);
  return c.text;
}

// ---- PackRip Section ----
function PackRipSection() {
  const [colorMode, setColorMode] = useState<ColorMode>({ type: 'pack', tier: 'rare' });
  const [key, setKey] = useState(0);
  const [status, setStatus] = useState<string>('');

  const handleComplete = useCallback(() => {
    setStatus('OPENED!');
    setTimeout(() => setStatus(''), 2000);
  }, []);

  const colors = getColors(colorMode);

  return (
    <div style={{ flex: '1 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontFamily: FONT, fontSize: '10px', color: '#aaa', letterSpacing: '1px' }}>
        PackRip
      </h2>
      <p style={{ fontSize: '12px', color: '#555', lineHeight: 1.5 }}>
        GSAP slice-model rip. Click the pack to rip it open.
      </p>

      {/* Color selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontFamily: FONT, fontSize: '8px', color: '#666' }}>PACK TIERS</span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {PACK_TIERS.map((tier) => {
            const active = colorMode.type === 'pack' && colorMode.tier === tier;
            const c = PACK_COLORS[tier];
            return (
              <button
                key={tier}
                onClick={() => { setColorMode({ type: 'pack', tier }); setKey((k) => k + 1); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 10px', border: `1px solid ${active ? c.text : '#333'}`,
                  borderRadius: '4px', background: active ? 'rgba(255,255,255,0.05)' : 'transparent',
                  color: active ? c.text : '#555', cursor: 'pointer',
                  fontFamily: FONT, fontSize: '7px', transition: 'all 0.15s',
                }}
              >
                <span style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: c.text, boxShadow: active ? `0 0 6px ${c.glow}` : 'none',
                  flexShrink: 0,
                }} />
                {TIER_LABELS[tier]}
              </button>
            );
          })}
        </div>

        <span style={{ fontFamily: FONT, fontSize: '8px', color: '#666', marginTop: '4px' }}>RIP BREAKS</span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {RIP_KEYS.map((k) => {
            const active = colorMode.type === 'rip' && colorMode.key === k;
            const c = RIP_COLORS[k];
            return (
              <button
                key={k}
                onClick={() => { setColorMode({ type: 'rip', key: k }); setKey((prev) => prev + 1); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 10px', border: `1px solid ${active ? c.text : '#333'}`,
                  borderRadius: '4px', background: active ? 'rgba(255,255,255,0.05)' : 'transparent',
                  color: active ? c.text : '#555', cursor: 'pointer',
                  fontFamily: FONT, fontSize: '7px', transition: 'all 0.15s',
                }}
              >
                <span style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: c.text, boxShadow: active ? `0 0 6px ${c.glow}` : 'none',
                  flexShrink: 0,
                }} />
                {RIP_LABELS[k]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={() => setKey((k) => k + 1)}
          style={{
            padding: '8px 16px', border: '1px solid #444', borderRadius: '4px',
            background: 'transparent', color: '#aaa', cursor: 'pointer',
            fontFamily: FONT, fontSize: '8px', transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#888'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.color = '#aaa'; }}
        >
          RESET
        </button>
        {status && (
          <span style={{ fontFamily: FONT, fontSize: '10px', color: colors.text, animation: 'none' }}>
            {status}
          </span>
        )}
      </div>

      {/* Animation container */}
      <div style={{
        width: '400px', maxWidth: '100%', height: '500px',
        border: `1px solid ${colors.text}22`, borderRadius: '8px',
        background: '#111', position: 'relative', overflow: 'hidden',
        boxShadow: `0 0 20px ${colors.glow}`,
      }}>
        <PackRip
          key={key}
          colors={colors}
          onComplete={handleComplete}
          logoEmoji="🃏"
          packName="BOOSTER"
        />
      </div>
    </div>
  );
}

// ---- PackTwist Section ----
function PackTwistSection() {
  const [tier, setTier] = useState<'rare' | 'premium'>('premium');
  const [key, setKey] = useState(0);
  const [status, setStatus] = useState<string>('');

  const handleComplete = useCallback(() => {
    setStatus('BURST!');
    setTimeout(() => setStatus(''), 2000);
  }, []);

  const colors = PACK_COLORS[tier];

  return (
    <div style={{ flex: '1 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontFamily: FONT, fontSize: '10px', color: '#aaa', letterSpacing: '1px' }}>
        PackTwist
      </h2>
      <p style={{ fontSize: '12px', color: '#555', lineHeight: 1.5 }}>
        GSAP twist + WebGL lightning explosion. Click to skip.
      </p>

      {/* Tier selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontFamily: FONT, fontSize: '8px', color: '#666' }}>TIER</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {(['rare', 'premium'] as const).map((t) => {
            const active = tier === t;
            const c = PACK_COLORS[t];
            return (
              <button
                key={t}
                onClick={() => { setTier(t); setKey((k) => k + 1); setStatus(''); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 10px', border: `1px solid ${active ? c.text : '#333'}`,
                  borderRadius: '4px', background: active ? 'rgba(255,255,255,0.05)' : 'transparent',
                  color: active ? c.text : '#555', cursor: 'pointer',
                  fontFamily: FONT, fontSize: '7px', transition: 'all 0.15s',
                }}
              >
                <span style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: c.text, boxShadow: active ? `0 0 6px ${c.glow}` : 'none',
                  flexShrink: 0,
                }} />
                {t.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={() => { setKey((k) => k + 1); setStatus(''); }}
          style={{
            padding: '8px 16px', border: '1px solid #444', borderRadius: '4px',
            background: 'transparent', color: '#aaa', cursor: 'pointer',
            fontFamily: FONT, fontSize: '8px', transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#888'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.color = '#aaa'; }}
        >
          REPLAY
        </button>
        {status && (
          <span style={{ fontFamily: FONT, fontSize: '10px', color: colors.text }}>
            {status}
          </span>
        )}
      </div>

      {/* Animation container */}
      <div style={{
        width: '400px', maxWidth: '100%', height: '500px',
        border: `1px solid ${colors.text}22`, borderRadius: '8px',
        background: '#111', position: 'relative', overflow: 'hidden',
        boxShadow: `0 0 20px ${colors.glow}`,
      }}>
        <PackTwist
          key={key}
          tier={tier}
          colors={colors}
          onComplete={handleComplete}
          logoEmoji="⚡"
          packName="PREMIUM"
        />
      </div>
    </div>
  );
}

// ---- PackCSS Section ----
function PackCSSSection() {
  const [tier, setTier] = useState<PackAnimationTier>('rare');
  const [playing, setPlaying] = useState(false);
  const [key, setKey] = useState(0);
  const [status, setStatus] = useState<string>('');

  const handlePlay = useCallback(() => {
    setKey((k) => k + 1);
    setPlaying(true);
    setStatus('');
  }, []);

  const handleComplete = useCallback(() => {
    setPlaying(false);
    setStatus('REVEALED!');
    setTimeout(() => setStatus(''), 2500);
  }, []);

  const colors = PACK_COLORS[tier];

  return (
    <div style={{ flex: '1 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontFamily: FONT, fontSize: '10px', color: '#aaa', letterSpacing: '1px' }}>
        PackCSS
      </h2>
      <p style={{ fontSize: '12px', color: '#555', lineHeight: 1.5 }}>
        CSS-only phases: shimmer → glow → lightning → burst → reveal.
      </p>

      {/* Tier selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontFamily: FONT, fontSize: '8px', color: '#666' }}>TIER</span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {PACK_TIERS.map((t) => {
            const active = tier === t;
            const c = PACK_COLORS[t];
            return (
              <button
                key={t}
                onClick={() => { setTier(t); setPlaying(false); setStatus(''); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 10px', border: `1px solid ${active ? c.text : '#333'}`,
                  borderRadius: '4px', background: active ? 'rgba(255,255,255,0.05)' : 'transparent',
                  color: active ? c.text : '#555', cursor: 'pointer',
                  fontFamily: FONT, fontSize: '7px', transition: 'all 0.15s',
                }}
              >
                <span style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: c.text, boxShadow: active ? `0 0 6px ${c.glow}` : 'none',
                  flexShrink: 0,
                }} />
                {TIER_LABELS[t]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={handlePlay}
          disabled={playing}
          style={{
            padding: '8px 20px', border: `1px solid ${playing ? '#333' : colors.text}`,
            borderRadius: '4px',
            background: playing ? 'transparent' : `${colors.text}22`,
            color: playing ? '#555' : colors.text, cursor: playing ? 'not-allowed' : 'pointer',
            fontFamily: FONT, fontSize: '8px', transition: 'all 0.15s',
          }}
        >
          {playing ? 'PLAYING...' : 'PLAY'}
        </button>
        {status && (
          <span style={{ fontFamily: FONT, fontSize: '10px', color: colors.text }}>
            {status}
          </span>
        )}
      </div>

      {/* Animation container — fixed height so layout stays stable */}
      <div style={{
        width: '400px', maxWidth: '100%', height: '500px',
        border: `1px solid ${colors.text}22`, borderRadius: '8px',
        background: '#111', position: 'relative', overflow: 'hidden',
        boxShadow: `0 0 20px ${colors.glow}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {!playing && !status && (
          <span style={{ fontFamily: FONT, fontSize: '9px', color: '#333' }}>
            PRESS PLAY
          </span>
        )}
        {!playing && status && (
          <span style={{ fontFamily: FONT, fontSize: '12px', color: colors.text }}>
            {status}
          </span>
        )}
        {playing && (
          <PackOpeningAnimation
            key={key}
            tier={tier}
            pack={{ name: 'BOOSTER PACK', logoEmoji: '⚡' }}
            onComplete={handleComplete}
            renderer={(props) => <PackCSS {...props} />}
          />
        )}
      </div>
    </div>
  );
}

// ---- Root App ----
export default function App() {
  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px', background: '#0a0a0a' }}>
      {/* Header */}
      <div style={{ marginBottom: '40px', borderBottom: '1px solid #1a1a1a', paddingBottom: '24px' }}>
        <h1 style={{
          fontFamily: FONT, fontSize: '14px', color: '#fff',
          letterSpacing: '2px', marginBottom: '8px',
        }}>
          card-pack-animations
        </h1>
        <p style={{ fontSize: '12px', color: '#444' }}>
          Interactive card pack opening animations — framework-agnostic core with React wrappers
        </p>
      </div>

      {/* Three-column layout */}
      <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <PackRipSection />
        <PackTwistSection />
        <PackCSSSection />
      </div>
    </div>
  );
}
