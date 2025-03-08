import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite, } from '@tanstack/router-plugin/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), TanStackRouterVite()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@server": path.resolve(__dirname, "../server"),
    },
  },
  server: {
    // cors: {
    //   origin(origin, cb) {
    //     console.log("🚀 ~ origin ~ cb:", cb)
    //     console.log("🚀 ~ origin ~ origin:", origin)
    //     return "*"
    //   },
    // },
    watch: {
      usePolling: true // sometimes helps with HMR not triggering on certain file types or systems
    },
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
      // "https://accounts.google.com": "https://accounts.google.com"
    },
  },
})
