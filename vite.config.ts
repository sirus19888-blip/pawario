import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed to GitHub Pages under /<repo>/, so assets need that base path.
// Override with BASE_PATH=/ when serving from a custom domain root.
const base = process.env.BASE_PATH ?? '/pawario/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 8192,
  },
});
