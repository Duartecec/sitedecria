import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Servidor de desenvolvimento para arquivos estáticos (HTML puro)
  server: {
    port: 5173,
    open: true,
  },
})
