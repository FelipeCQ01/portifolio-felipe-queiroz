import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Necessário para abrir o site de fora do container.
    host: true,
    port: 5173,
    // No Windows, o container só percebe arquivos salvos se ficar verificando.
    watch: { usePolling: true, interval: 300, ignored: ['**/node_modules/**'] },
  },
})
