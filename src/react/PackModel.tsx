import { memo } from 'react';
import type { PackColorScheme } from '../core/types';
import { CARD_W, CARD_H, CARD_D, SLICES, SLICE_H, getPouch } from '../core/sliceGeometry';
import { DEFAULT_COLORS } from '../core/colors';

export { CARD_W, CARD_H, CARD_D, SLICES, SLICE_H };

const half = CARD_D / 2;

export interface PackSliceProps {
  index: number;
  sliceRef: (el: HTMLDivElement | null) => void;
  colors?: PackColorScheme;
  logoUrl?: string;
  logoEmoji?: string;
  packName?: string;
}

export const PackSlice = memo(function PackSlice({
  index, sliceRef, colors, logoUrl, logoEmoji, packName,
}: PackSliceProps) {
  const c = colors || DEFAULT_COLORS;
  const y = index * SLICE_H;
  const t = index / (SLICES - 1);
  const zBulge = getPouch(t);
  const isCrimp = t < 0.08 || t > 0.92;

  return (
    <div
      ref={sliceRef}
      style={{
        position: 'absolute',
        top: y,
        left: 0,
        width: CARD_W,
        height: SLICE_H + 3,
        transformStyle: 'preserve-3d',
        transformOrigin: `${CARD_W / 2}px ${SLICE_H / 2}px ${zBulge}px`,
        willChange: 'transform',
        contain: 'layout style',
      }}
    >
      {/* Front face */}
      <div style={{
        position: 'absolute',
        width: CARD_W,
        height: SLICE_H + 3,
        overflow: 'hidden',
        transform: `translateZ(${half + zBulge}px)`,
        backfaceVisibility: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: -y,
          left: 0,
          width: CARD_W,
          height: CARD_H,
          background: isCrimp
            ? `linear-gradient(145deg, ${c.crimp}, ${c.crimpDark})`
            : `linear-gradient(145deg, ${c.faceDark}, ${c.face}, ${c.faceDark})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}>
          {logoUrl ? (
            <img src={logoUrl} alt="" style={{ width: 90, height: 90, objectFit: 'contain', opacity: 0.9 }} loading="lazy" />
          ) : (
            <span style={{ fontSize: 70, opacity: 0.9 }}>{logoEmoji || '🃏'}</span>
          )}
          {packName && (
            <div style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 8,
              color: c.text,
              textAlign: 'center',
              textShadow: `0 0 8px ${c.glow}`,
              lineHeight: 1.5,
            }}>
              {packName}
            </div>
          )}
        </div>
      </div>

      {/* Left edge */}
      <div style={{
        position: 'absolute',
        width: CARD_D + zBulge * 2,
        height: SLICE_H + 3,
        background: isCrimp
          ? `linear-gradient(90deg, ${c.edgeDark}, ${c.crimpDark})`
          : `linear-gradient(90deg, ${c.edge}, ${c.edgeDark})`,
        left: 0,
        transform: `rotateY(-90deg) translateZ(${-(CARD_D + zBulge * 2) / 2}px)`,
        transformOrigin: 'left',
      }} />

      {/* Right edge */}
      <div style={{
        position: 'absolute',
        width: CARD_D + zBulge * 2,
        height: SLICE_H + 3,
        background: isCrimp
          ? `linear-gradient(-90deg, ${c.edgeDark}, ${c.crimpDark})`
          : `linear-gradient(-90deg, ${c.edge}, ${c.edgeDark})`,
        right: 0,
        transform: `rotateY(90deg) translateZ(${-(CARD_D + zBulge * 2) / 2}px)`,
        transformOrigin: 'right',
      }} />
    </div>
  );
});
