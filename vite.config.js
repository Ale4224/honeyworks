import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { hostname } from 'node:os'
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { allowedHosts: [hostname(), '.ts.net'] },
  build: { assetsInlineLimit: 100000 },
})
