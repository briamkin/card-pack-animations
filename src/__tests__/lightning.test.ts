import { describe, it, expect } from 'vitest';
import { LIGHTNING_VERT, LIGHTNING_FRAG } from '../core/lightning';

describe('lightning shader source', () => {
  it('exports vertex shader with aPosition attribute', () => {
    expect(LIGHTNING_VERT).toContain('aPosition');
    expect(LIGHTNING_VERT).toContain('gl_Position');
  });
  it('exports fragment shader with required uniforms', () => {
    expect(LIGHTNING_FRAG).toContain('iResolution');
    expect(LIGHTNING_FRAG).toContain('iTime');
    expect(LIGHTNING_FRAG).toContain('uIntensity');
    expect(LIGHTNING_FRAG).toContain('uScale');
  });
  it('fragment shader contains bolt function', () => {
    expect(LIGHTNING_FRAG).toContain('bolt');
    expect(LIGHTNING_FRAG).toContain('fbm');
  });
});
