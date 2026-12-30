import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],                    // Tailwind erzeugt CSS aus den Klassen
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),  // @/ steht für src/, ersetzt ../../
    },
  },
  server: {
    // PROXY: Vite leitet /api an das Backend weiter, der Browser sieht nur einen Origin: https://vite.dev/config/server-options#server-proxy
    proxy: {
      "/api": "http://localhost:8080",      // Java, Default von Spring Boot
      // "/api": "http://localhost:5281",   // C#, aus launchSettings.json
    },
  },
})
