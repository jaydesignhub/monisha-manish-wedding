import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ensures the built site runs seamlessly on GitHub Pages subpaths,
// Netlify Drop, Cloudflare Pages, or any static folder without broken asset paths.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
