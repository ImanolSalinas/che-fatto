import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve el sitio en https://imanolsalinas.github.io/che-fatto/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/che-fatto/' : '/',
  plugins: [react()],
}))
