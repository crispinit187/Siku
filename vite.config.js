import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Repo is github.com/crispinit187/Siku -> served at /Siku/ on GitHub Pages
export default defineConfig({
  base: '/Siku/',
  plugins: [react()],
})
