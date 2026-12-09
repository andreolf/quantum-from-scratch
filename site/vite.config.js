import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// Vercel sets VERCEL=1 during its builds. There the site lives at the domain root,
// so it gets base '/' and the cookieless Vercel Web Analytics script.
// GitHub Pages builds keep base '/quantum-from-scratch/' and ship no analytics.
const onVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  base: process.env.PLAYWRIGHT_TEST || onVercel ? '/' : (process.env.NODE_ENV === 'production' ? '/quantum-from-scratch/' : './'),
  define: { __VERCEL_ANALYTICS__: JSON.stringify(onVercel) },
  server: { fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
  build: { chunkSizeWarningLimit: 1200, target: 'es2020', outDir: '../docs' },
});
