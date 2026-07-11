
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  resolve: {
    alias: [
      { find: /^~/, replacement: "" },
    ],
  },
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Копируем .htaccess в dist
    copyPublicDir: true,
  },
})
