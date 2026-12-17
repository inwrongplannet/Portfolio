import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Drives the masthead's "updated <Mon YYYY>" dateline.
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
})
