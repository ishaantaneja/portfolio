import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://ishaantaneja.github.io/portfolio/
// For a user site (ishaantaneja.github.io) or custom domain, set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
