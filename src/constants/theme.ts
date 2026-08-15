import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  bg: '#0B0D12',
  surface: '#141821',
  surfaceAlt: '#1C212C',
  border: '#252B38',
  gold: '#F5C542',
  goldDim: '#7A6320',
  text: '#F2F4F8',
  textSecondary: '#9AA3B2',
  textMuted: '#646E7F',
  success: '#3FD68C',
  danger: '#FF6B6B',
  track: '#222836',
} as const;

export const CategoryColors = {
  fitness: '#FF7A5A',
  fatloss: '#3FD68C',
  productivity: '#5AA9FF',
  developer: '#B98BFF',
  career: '#F5C542',
} as const;

export const StatColors = {
  strength: '#FF7A5A',
  wellness: '#3FD68C',
  discipline: '#5AA9FF',
  knowledge: '#B98BFF',
  career: '#F5C542',
} as const;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', rounded: 'normal', mono: 'monospace' },
  web: { sans: 'var(--font-display)', rounded: 'var(--font-rounded)', mono: 'var(--font-mono)' },
})!;

export const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 48,
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const MaxContentWidth = 560;
