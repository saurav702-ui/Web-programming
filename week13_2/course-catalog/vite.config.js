import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the production build from this nested dist directory.
  base: '/Web-programming/week13_2/course-catalog/dist/',
  build: { outDir: 'dist', emptyOutDir: true },
})
