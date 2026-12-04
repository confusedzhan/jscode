import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = имя репозитория на GitHub Pages: https://<логин>.github.io/jscode/
// Локально (npm run dev) сайт открывается в корне: http://localhost:5173/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/jscode/' : '/',
  server: { open: true },
}))
