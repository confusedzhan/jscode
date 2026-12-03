import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = имя репозитория на GitHub Pages: https://<логин>.github.io/antifish-trainer/
// Локально (npm run dev) сайт открывается в корне: http://localhost:5173/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/antifish-trainer/' : '/',
  server: { open: true },
}))
