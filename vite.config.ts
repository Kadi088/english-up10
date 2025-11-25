
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Important: makes paths relative for GitHub Pages deployment
  build: {
    outDir: 'docs',
  }
})
