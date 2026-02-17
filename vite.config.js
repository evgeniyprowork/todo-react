import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// add alias Step 1
import { fileURLToPath, URL } from 'node:url'



// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // add alias Step 2
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
