/**
 * Design tokens — exactly as defined in the approved design system.
 * Do not add new colors here; reuse the existing palette.
 */

export const color = {
  primary: { 500: '#007BFF' },
  secondary: { 500: '#6C757D' },
  success: { 500: '#28A745' },
  danger: { 500: '#DC3545' },
  accent: { 500: '#FFC107' },
  background: { 500: '#F8F9FA' },
  text: { 500: '#343A40' },
} as const;

/** Semantic aliases. */
export const semanticColor = {
  primary: color.primary[500],
  error: color.danger[500],
  surface: color.background[500],
} as const;

export const typography = {
  fontFamily: "'Segoe UI', sans-serif",
} as const;

/** Flat token map keyed by token name (e.g. `color.primary.500`). */
export const tokens = {
  'color.primary.500': color.primary[500],
  'color.secondary.500': color.secondary[500],
  'color.success.500': color.success[500],
  'color.danger.500': color.danger[500],
  'color.accent.500': color.accent[500],
  'color.background.500': color.background[500],
  'color.text.500': color.text[500],
  'color.primary': semanticColor.primary,
  'color.error': semanticColor.error,
  'color.surface': semanticColor.surface,
  'typography.fontFamily': typography.fontFamily,
} as const;
