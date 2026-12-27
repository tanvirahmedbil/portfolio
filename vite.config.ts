import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Only the build-time render imports the pictures, so it has to write them out (scripts/prerender.mjs moves them to dist).
  build: { ssrEmitAssets: true },
})
