import type { PackAnimationTier, PackColorScheme } from './types';

export const PACK_COLORS: Record<PackAnimationTier, PackColorScheme> = {
  common: {
    face: '#1a4030', faceDark: '#0a2018',
    crimp: '#1a3528', crimpDark: '#0a1a12',
    edge: '#2a6048', edgeDark: '#1a4030',
    text: '#66ffaa', glow: 'rgba(100,255,170,0.5)',
  },
  uncommon: {
    face: '#1a3070', faceDark: '#0a1838',
    crimp: '#162858', crimpDark: '#0a1230',
    edge: '#2a50a0', edgeDark: '#1a3070',
    text: '#66aaff', glow: 'rgba(100,170,255,0.5)',
  },
  rare: {
    face: '#3a1870', faceDark: '#1a0a30',
    crimp: '#2a1050', crimpDark: '#1a0a30',
    edge: '#5a2890', edgeDark: '#3a1870',
    text: '#cc88ff', glow: 'rgba(200,130,255,0.5)',
  },
  premium: {
    face: '#3a2800', faceDark: '#1a1000',
    crimp: '#2a1e00', crimpDark: '#140c00',
    edge: '#5a4010', edgeDark: '#3a2800',
    text: '#ffd700', glow: 'rgba(255,215,0,0.5)',
  },
};

export const RIP_COLORS: Record<string, PackColorScheme> = {
  bronze_spot: {
    face: '#8b5e3c', faceDark: '#5a3520',
    crimp: '#6b4428', crimpDark: '#4a2a18',
    edge: '#a07050', edgeDark: '#8b5e3c',
    text: '#d4a574', glow: 'rgba(212,165,116,0.5)',
  },
  silver_spot: {
    face: '#8a8a9a', faceDark: '#5a5a6a',
    crimp: '#6a6a7a', crimpDark: '#4a4a5a',
    edge: '#a0a0b0', edgeDark: '#8a8a9a',
    text: '#c0c0d0', glow: 'rgba(192,192,210,0.5)',
  },
  gold_spot: {
    face: '#b8960f', faceDark: '#7a6408',
    crimp: '#8a7010', crimpDark: '#5a4a08',
    edge: '#d4b020', edgeDark: '#b8960f',
    text: '#ffd700', glow: 'rgba(255,215,0,0.5)',
  },
  diamond_spot: {
    face: '#4a8aaa', faceDark: '#2a5a7a',
    crimp: '#3a6a8a', crimpDark: '#1a4a6a',
    edge: '#6aaacc', edgeDark: '#4a8aaa',
    text: '#aaeeff', glow: 'rgba(170,238,255,0.5)',
  },
};

export const DEFAULT_COLORS: PackColorScheme = {
  face: '#3a1870', faceDark: '#1a0a30',
  crimp: '#2a1050', crimpDark: '#1a0a30',
  edge: '#5a2890', edgeDark: '#3a1870',
  text: '#ffcc00', glow: 'rgba(255,200,0,0.5)',
};
