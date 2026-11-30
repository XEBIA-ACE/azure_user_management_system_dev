/**
 * Design tokens - exactly as defined in the approved design system.
 * Do not add new colors here; reuse these.
 */
export const tokens = {
  'color.primary.500': '#0057D9',
  'color.accent.500': '#28A745',
  'color.neutral.500': '#A9A9A9',
  'color.error.500': '#E63946',
  'color.background.light': '#F5F5F5',
  'color.text.dark': '#333333',
  'color.primary': '#0057D9',
  'color.accent': '#28A745',
  'color.error': '#E63946',
} as const;

/** Design system colors (named palette). */
export const colors = {
  primary: tokens['color.primary.500'],
  secondary: tokens['color.neutral.500'],
  accent: tokens['color.accent.500'],
  background: tokens['color.background.light'],
  text: tokens['color.text.dark'],
  errorRed: tokens['color.error.500'],
} as const;

export const typography = {
  fontFamily: "'Roboto', sans-serif",
} as const;

export type TokenName = keyof typeof tokens;
