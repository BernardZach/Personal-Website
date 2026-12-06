import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    rollupOptions: {
      input: {
        main: 'index.html',
        blog: './blog/index.html',
        weddingblog: './blog-post1/index.html',
      },
    },
  },
});
