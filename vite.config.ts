/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// base must match the GitHub Pages repo name (case-sensitive) so deep links resolve.
// Repo: github.com/Anuj-Khadka/DataLens -> served at /DataLens/.
export default defineConfig({
  base: '/DataLens/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.ts'],
    css: true,
  },
});
