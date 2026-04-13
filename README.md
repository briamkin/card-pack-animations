# card-pack-animations

Interactive card pack opening animations for web apps. Framework-agnostic core with React convenience wrappers.

## Features

- **PackRip** — 3D slice-based pack with tab-rip animation (GSAP)
- **PackTwist** — Escalating twist with WebGL lightning bolts (GSAP + raw WebGL)
- **PackCSS** — CSS-only phase renderer with shimmer, lightning SVGs, burst particles
- **PackWebGL** — Three.js phase renderer with 3D pack mesh, orbiting lights, particle burst
- **Framework-agnostic core** — use `createRipTimeline()` / `createTwistTimeline()` with any framework
- **Customizable colors** — full `PackColorScheme` for theming

## Install

```bash
npm install card-pack-animations gsap
```

For React components:
```bash
npm install card-pack-animations gsap react react-dom
```

For the WebGL renderer (optional):
```bash
npm install @react-three/fiber @react-three/drei three
```

## Quick Start — React

```tsx
import { PackRip, PACK_COLORS } from 'card-pack-animations/react';
import 'card-pack-animations/styles.css';

function App() {
  return (
    <div style={{ width: 400, height: 500 }}>
      <PackRip
        onComplete={() => console.log('Pack opened!')}
        colors={PACK_COLORS.premium}
      />
    </div>
  );
}
```

## Quick Start — Vanilla

```ts
import { createRipTimeline, PACK_COLORS } from 'card-pack-animations';
import gsap from 'gsap';

const slices = document.querySelectorAll('.pack-slice');
const wrapper = document.querySelector('.pack-wrapper');

const controller = createRipTimeline(gsap, {
  slices: Array.from(slices) as HTMLElement[],
  wrapper: wrapper as HTMLElement,
}, {
  colors: PACK_COLORS.rare,
  onComplete: () => console.log('done'),
});

// Trigger manually:
controller.triggerRip();

// Or skip:
controller.skip();

// Cleanup:
controller.destroy();
```

## Components

### PackRip
Simple pack rip — idle sway, click/tap to rip, auto-rips after delay.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onComplete` | `() => void` | required | Called when rip animation finishes |
| `colors` | `PackColorScheme` | purple | Color palette |
| `autoRipDelay` | `number` | 1500 | Ms before auto-rip |
| `logoUrl` | `string` | — | Pack face image URL |
| `logoEmoji` | `string` | '🃏' | Fallback emoji |
| `packName` | `string` | — | Text label on pack face |

### PackTwist
Premium pack twist with escalating rotation and WebGL lightning.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `tier` | `'rare' \| 'premium'` | required | Controls speed (rare = 0.75x) |
| `onComplete` | `() => void` | required | Called when animation finishes |
| `colors` | `PackColorScheme` | purple | Color palette |

### PackOpeningAnimation
Phase orchestrator — wraps a renderer (PackCSS or PackWebGL).

```tsx
import { PackOpeningAnimation, PackCSS } from 'card-pack-animations/react';

<PackOpeningAnimation
  tier="rare"
  pack={{ name: 'Booster Pack', logoEmoji: '⚡' }}
  onComplete={() => setRevealed(true)}
  renderer={(props) => <PackCSS {...props} />}
/>
```

## Color Customization

```ts
import type { PackColorScheme } from 'card-pack-animations';

const myColors: PackColorScheme = {
  face: '#1a4030',
  faceDark: '#0a2018',
  crimp: '#1a3528',
  crimpDark: '#0a1a12',
  edge: '#2a6048',
  edgeDark: '#1a4030',
  text: '#66ffaa',
  glow: 'rgba(100,255,170,0.5)',
};
```

## License

MIT
