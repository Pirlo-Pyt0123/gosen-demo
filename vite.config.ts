import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Rutas relativas: la carpeta `dist` funciona subida en cualquier lugar.
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 3100 },
})
