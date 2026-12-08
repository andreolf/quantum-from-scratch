import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  build: {
    outDir: '../docs',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/katex')) return 'katex';
        }
      }
    }
  },
  server: {
    port: 4792,
    strictPort: true
  }
});
