import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = имя репозитория на GitHub Pages: https://<логин>.github.io/antifish-trainer/
export default defineConfig({
  plugins: [react()],
  base: '/antifish-trainer/',
})
