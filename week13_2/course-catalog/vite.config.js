import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This base matches the folder path in the Web-programming GitHub repository.
export default defineConfig({
  plugins: [react()],
  base: '/Web-programming/week13_2/course-catalog/',
})
