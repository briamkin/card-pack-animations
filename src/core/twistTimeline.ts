import type gsapType from 'gsap';
import type { PackColorScheme } from './types';
import { SLICES } from './sliceGeometry';
import { initLightningGL, type LightningController } from './lightning';

export interface TwistElements {
  slices: HTMLElement[];
  wrapper: HTMLElement;
  glowOverlay: HTMLElement;
  burstOverlay: HTMLElement;
  lightningCanvas: HTMLCanvasElement;
}

export interface TwistOptions {
  tier: 'rare' | 'premium';
  colors?: PackColorScheme;
  onComplete?: () => void;
}

export interface TwistController {
  skip: () => void;
  destroy: () => void;
}

export function createTwistTimeline(
  gsap: typeof gsapType,
  elements: TwistElements,
  options: TwistOptions,
): TwistController {
  const { slices, wrapper, glowOverlay, burstOverlay, lightningCanvas } = elements;
  const speed = options.tier === 'rare' ? 0.75 : 1;
  let completed = false;
  let lightning: LightningController | null = null;

  function complete() {
    if (completed) return;
    completed = true;
    lightning?.stop();
    options.onComplete?.();
  }

  slices.forEach(sl => {
    gsap.set(sl, { x: 0, y: 0, opacity: 1, clearProps: 'transform' });
  });
  gsap.set(burstOverlay, { opacity: 0, scale: 1 });
  gsap.set(glowOverlay, { opacity: 0 });
  gsap.set(wrapper, { opacity: 1 });

  const proxy = { twist: 0, bendX: 0, baseY: 0, glow: 0 };

  function applyTwist() {
    const g = proxy.glow;
    slices.forEach((slice, i) => {
      const t = (i / (SLICES - 1)) - 0.5;
      const yRot = t * proxy.twist;
      const xRot = t * proxy.bendX;
      slice.style.transform = `rotateY(${yRot}deg) rotateX(${xRot}deg) rotateY(${proxy.baseY}deg)`;

      const frontFace = slice.firstElementChild as HTMLElement | null;
      if (frontFace && g > 0.05) {
        const edgeGlow = Math.min(g * 1.2, 1);
        frontFace.style.boxShadow =
          `0 0 ${4 + edgeGlow * 12}px rgba(255,200,0,${edgeGlow * 0.5}), ` +
          `inset 0 0 ${edgeGlow * 8}px rgba(255,200,0,${edgeGlow * 0.15})`;
      } else if (frontFace) {
        frontFace.style.boxShadow = 'none';
      }
    });

    const g2 = proxy.glow;
    const size = 60 + g2 * 300;
    glowOverlay.style.width = `${size}px`;
    glowOverlay.style.height = `${size}px`;
    glowOverlay.style.background =
      `radial-gradient(circle, rgba(255,255,255,${g2 * 0.9}) 0%, rgba(255,220,100,${g2 * 0.6}) 20%, rgba(255,180,0,${g2 * 0.3}) 45%, transparent 70%)`;
    glowOverlay.style.opacity = String(Math.min(g2 * 2.5, 1));
  }

  const lightningProxy = { intensity: 0.15, scale: 0.25 };

  const tl = gsap.timeline();
  const s = speed;

  // Phase 1: Gentle sway
  tl.to(proxy, { baseY: 12, twist: 15, duration: 0.4 * s, ease: 'power1.inOut', onUpdate: applyTwist });
  tl.to(proxy, { baseY: -12, twist: -15, duration: 0.4 * s, ease: 'power1.inOut', onUpdate: applyTwist });
  tl.to(proxy, { baseY: 0, twist: 0, duration: 0.2 * s, ease: 'power1.inOut', onUpdate: applyTwist });

  // Phase 2: Intensifying
  tl.to(proxy, { twist: 35, glow: 0.15, duration: 0.27 * s, ease: 'power2.in', onUpdate: applyTwist });
  tl.to(proxy, { twist: -35, duration: 0.23 * s, ease: 'power2.inOut', onUpdate: applyTwist });
  tl.to(proxy, { twist: 50, glow: 0.3, duration: 0.2 * s, ease: 'power2.in', onUpdate: applyTwist });
  tl.to(proxy, { twist: -55, duration: 0.17 * s, ease: 'power2.inOut', onUpdate: applyTwist });

  // Phase 3: Building
  tl.to(proxy, { twist: 60, glow: 0.5, baseY: 12, duration: 0.17 * s, ease: 'power3.in', onUpdate: applyTwist });
  tl.to(proxy, { twist: -65, baseY: -12, glow: 0.6, duration: 0.13 * s, ease: 'power2.inOut', onUpdate: applyTwist });
  tl.to(proxy, { twist: 75, baseY: 8, glow: 0.75, bendX: 8, duration: 0.12 * s, ease: 'power3.in', onUpdate: applyTwist });
  tl.to(proxy, { twist: -80, baseY: -8, bendX: -8, glow: 0.85, duration: 0.1 * s, ease: 'power2.inOut', onUpdate: applyTwist });

  // Phase 4: Lightning
  tl.call(() => {
    lightning = initLightningGL(lightningCanvas);
    if (lightning) {
      lightning.setIntensity(lightningProxy.intensity);
      lightning.setScale(lightningProxy.scale);
      lightning.start();
    }
  });

  function syncLightning() {
    lightning?.setIntensity(lightningProxy.intensity);
    lightning?.setScale(lightningProxy.scale);
  }

  tl.to(lightningProxy, { intensity: 0.3, duration: 0.1 * s, ease: 'power2.in', onUpdate: syncLightning });
  tl.to(lightningProxy, { scale: 0.35, duration: 0.1 * s, ease: 'power2.in', onUpdate: syncLightning }, '-=0.1');
  tl.to(proxy, { twist: 90, bendX: 10, glow: 0.95, duration: 0.1 * s, ease: 'power3.in', onUpdate: applyTwist }, '-=0.1');

  tl.to(lightningProxy, { intensity: 0.5, duration: 0.08 * s, ease: 'power2.in', onUpdate: syncLightning });
  tl.to(lightningProxy, { scale: 0.55, duration: 0.08 * s, ease: 'power2.in', onUpdate: syncLightning }, '-=0.08');
  tl.to(proxy, { twist: -85, bendX: -10, glow: 1, duration: 0.08 * s, ease: 'power2.inOut', onUpdate: applyTwist }, '-=0.08');

  tl.to(lightningProxy, { intensity: 0.8, duration: 0.17 * s, ease: 'power2.in', onUpdate: syncLightning });
  tl.to(lightningProxy, { scale: 0.65, duration: 0.17 * s, ease: 'power2.in', onUpdate: syncLightning }, '-=0.17');
  tl.to(proxy, { twist: 100, bendX: 0, baseY: 0, glow: 1, duration: 0.17 * s, ease: 'power3.in', onUpdate: applyTwist }, '-=0.17');

  tl.to({}, { duration: 0.33 * s });

  tl.to(lightningProxy, { intensity: 1.5, duration: 0.07 * s, ease: 'power3.in', onUpdate: syncLightning });
  tl.to(lightningProxy, { scale: 1.0, duration: 0.07 * s, ease: 'power3.in', onUpdate: syncLightning }, '-=0.07');
  tl.to(burstOverlay, { opacity: 0.8, scale: 1, duration: 0.1 * s, ease: 'power2.out' }, '-=0.03');

  tl.call(() => lightning?.stop());
  tl.set(wrapper, { opacity: 0 });
  tl.call(() => complete());

  return {
    skip: () => {
      tl.kill();
      lightning?.stop();
      gsap.set(wrapper, { opacity: 0 });
      complete();
    },
    destroy: () => {
      tl.kill();
      lightning?.dispose();
    },
  };
}
