import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: false,
    fs: {
      strict: true,
    },
  },
  build: {
    sourcemap: false,
    target: 'es2020',
  },
})
