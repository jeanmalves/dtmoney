import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/transactions': {
        target: 'http://localhost:3333',
        changeOrigin: true,
      },
      '/categories': {
        target: 'http://localhost:3333',
        changeOrigin: true,
      }
    }
  }
})
