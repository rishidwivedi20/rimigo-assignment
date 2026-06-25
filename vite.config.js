import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Anchor root to this file's directory so the project builds/serves correctly
// regardless of the current working directory.
const root = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  root,
  plugins: [react(), tailwindcss()],
})
