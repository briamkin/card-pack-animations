import { defineConfig } from 'tsup';
import { copyFileSync } from 'fs';

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    external: ['react', 'react-dom', 'gsap'],
  },
  {
    entry: { 'react/index': 'src/react/index.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    external: ['react', 'react-dom', 'gsap', 'card-pack-animations'],
    onSuccess: async () => {
      copyFileSync('src/react/styles.css', 'dist/styles.css');
    },
  },
]);
