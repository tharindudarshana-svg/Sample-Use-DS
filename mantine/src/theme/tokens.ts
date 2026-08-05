/**
 * Design tokens for the Ash design system, extracted from
 * `Ash Component Library.dc.html`. Every Entgra* component reads color,
 * radius, spacing and shadow values from here (or from the matching CSS
 * custom properties in `tokens.css`) rather than hardcoding hex values, so
 * the whole library re-themes from `accent` + `radius` alone.
 */

export const ashNeutrals = {
  25: '#fbfbfc',
  50: '#f6f7f8',
  100: '#eceef1',
  200: '#dde0e5',
  300: '#c4c9d1',
  400: '#9aa1ad',
  500: '#6b7280',
  600: '#4b5563',
  700: '#374151',
  900: '#12161d',
} as const;

export const semanticColors = {
  success: { text: '#15803d', soft: '#e9f6ee' },
  warning: { text: '#b45309', soft: '#fdf1e3' },
  danger: { text: '#b91c1c', soft: '#fbeaea' },
  info: { text: '#1d4ed8', soft: '#e8eefc' },
} as const;

export const defaultAccent = '#2b303b';
export const defaultRadius = 12;

export const shadows = {
  level1: '0 1px 2px rgba(16,24,40,.04)',
  level2: '0 4px 12px rgba(16,24,40,.08)',
  level3: '0 12px 28px rgba(16,24,40,.12)',
  level4: '0 24px 60px rgba(16,24,40,.22)',
} as const;

export const spacingScale = [4, 8, 12, 16, 24, 32, 48] as const;

export const fontFamily = {
  base: "'Poppins', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
} as const;

export const typeScale = {
  display: { size: 44, weight: 600, letterSpacing: '-.025em', lineHeight: 1 },
  h1: { size: 32, weight: 600, letterSpacing: '-.02em', lineHeight: 1.1 },
  h2: { size: 24, weight: 600, letterSpacing: '-.015em', lineHeight: 1.2 },
  h3: { size: 18, weight: 600, letterSpacing: 'normal', lineHeight: 1.3 },
  body: { size: 15, weight: 400, letterSpacing: 'normal', lineHeight: 1.6 },
  label: { size: 13, weight: 500, letterSpacing: 'normal', lineHeight: 1.4 },
  caption: { size: 11, weight: 600, letterSpacing: '.09em', lineHeight: 1.4 },
} as const;

/** Brand accent presets shown in the original design's "Tweaks" panel. Purely a convenience list for preset pickers — any hex works as `accent`. */
export const accentPresets = [
  { name: 'Ash (default)', value: defaultAccent },
  { name: 'Violet', value: '#5b3df0' },
  { name: 'Teal', value: '#0f766e' },
  { name: 'Amber', value: '#b45309' },
  { name: 'Blue', value: '#1d4ed8' },
  { name: 'Green', value: '#15803d' },
  { name: 'Rose', value: '#be123c' },
] as const;

export type SemanticTone = keyof typeof semanticColors;
