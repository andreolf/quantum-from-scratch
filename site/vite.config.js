import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: process.env.PLAYWRIGHT_TEST ? '/' : (process.env.NODE_ENV === 'production' ? '/quantum-from-scratch/' : './'),
  server: { fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
  build: { chunkSizeWarningLimit: 1200, target: 'es2020', outDir: '../docs' },
});
