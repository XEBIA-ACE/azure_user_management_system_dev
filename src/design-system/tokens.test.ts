import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { tokens } from './tokens';

describe('design tokens', () => {
  it('match the approved design system', () => {
    expect(tokens).toEqual({
      'color.primary.500': '#007BFF',
      'color.secondary.500': '#6C757D',
      'color.success.500': '#28A745',
      'color.danger.500': '#DC3545',
      'color.accent.500': '#FFC107',
      'color.background.500': '#F8F9FA',
      'color.text.500': '#343A40',
      'color.primary': '#007BFF',
      'color.error': '#DC3545',
      'color.surface': '#F8F9FA',
      'typography.fontFamily': "'Segoe UI', sans-serif",
    });
  });

  it('CSS custom properties stay in sync with tokens.ts', () => {
    const css = readFileSync(fileURLToPath(new URL('./tokens.css', import.meta.url)), 'utf8');
    for (const [name, value] of Object.entries(tokens)) {
      if (!name.endsWith('.500')) continue;
      const cssVar = `--${name.replace(/\./g, '-')}`;
      expect(css.toLowerCase()).toContain(`${cssVar}: ${value.toLowerCase()};`);
    }
  });

  it('stylesheets use no colors outside the design system palette', () => {
    const palette = new Set(
      Object.values(tokens)
        .filter((v) => v.startsWith('#'))
        .map((v) => v.toLowerCase()),
    );
    for (const file of ['./tokens.css', '../styles/global.css']) {
      const css = readFileSync(fileURLToPath(new URL(file, import.meta.url)), 'utf8');
      for (const hex of css.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []) {
        expect(palette, `${file} uses ${hex}`).toContain(hex.toLowerCase());
      }
    }
  });
});
