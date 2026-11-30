import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Pages the React app answers (same URLs as the original HTML files).
const APP_PATHS = new Set(['/', '/home.html', '/dashboard.html', '/sell-Product.html', '/sell-product.html'])

// In dev, send those URLs to the React page (production does the same through vercel.json rewrites).
const appFallback = () => ({
  name: 'app-fallback',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = (req.url || '').split('?')[0]
      if (APP_PATHS.has(path)) req.url = '/app/index.html'
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), appFallback()],
  server: { open: '/home.html' },
  build: {
    // The React app is built from app/index.html. Everything in /public (the other original pages) is copied as-is.
    rollupOptions: { input: { app: 'app/index.html' } },
  },
})
