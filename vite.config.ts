import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // three.js lives in its own lazily loaded chunk (~220 KB gzip); everything
    // else stays far below this limit.
    chunkSizeWarningLimit: 900,
  },
})
