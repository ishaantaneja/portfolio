import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://ishaantaneja.github.io/cybersec_portfolio/
// When the repo is renamed to `portfolio`, change base to '/portfolio/'.
// For a user site (ishaantaneja.github.io) or custom domain, set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/cybersec_portfolio/',
})
