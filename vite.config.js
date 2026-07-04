import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  // Asset base for GitHub Pages (https://mammad-ali.github.io/core-vs/);
  // local dev keeps serving from the root.
  base: command === 'build' ? '/core-vs/' : '/',
  plugins: [react(), tailwindcss()],
}))
