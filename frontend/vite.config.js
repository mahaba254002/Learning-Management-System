import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward local API calls to the FastAPI server started from backend/.
      '/api': {
        target: process.env.VITE_API_PROXY || 'http://127.0.0.1:8010',
        changeOrigin: true,
      },
    },
  },
})
