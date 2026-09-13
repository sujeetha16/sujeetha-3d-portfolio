import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the site deploys to GitHub Pages / any sub-path
  base: './',
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          // NOTE: drei is intentionally NOT listed here — it must stay inside
          // the lazily-loaded TechConstellationCanvas chunk.
          motion: ['framer-motion'],
        },
      },
    },
  },
})