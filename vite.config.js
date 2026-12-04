import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// base = имя репозитория на GitHub Pages: https://<логин>.github.io/jscode/
// Локально (npm run dev) сайт открывается в корне: http://localhost:5173/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // '@/…' → src/… (как в shadcn: компоненты интерфейса лежат в src/components/ui)
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  base: command === 'build' ? '/jscode/' : '/',
  server: { open: true },
}))
