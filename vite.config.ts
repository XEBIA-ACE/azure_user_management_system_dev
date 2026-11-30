import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Only variables prefixed with VITE_ are exposed to client code (Vite default).
// Runtime configuration is read and validated in src/config/env.ts.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
});
