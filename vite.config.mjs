import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The site is served from https://kabeerchaturvedi.github.io/Corona-tracker/
  base: '/Corona-tracker/',
  plugins: [react()],
  server: { port: 3000, open: true },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
