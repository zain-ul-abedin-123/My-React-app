import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/My-React-app/', // Adjust the base path if needed
  plugins: [react()],
})
