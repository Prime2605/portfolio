import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const CANONICAL_SITE_URL = 'https://portfolio-phi-puce-28.vercel.app'

const injectOgBaseUrl = () => ({
  name: 'inject-og-base-url',
  transformIndexHtml(html) {
    const rawHost =
      process.env.VITE_SITE_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.VERCEL_BRANCH_URL ||
      process.env.VERCEL_URL ||
      CANONICAL_SITE_URL
    const base = rawHost.startsWith('http')
      ? rawHost.replace(/\/+$/, '')
      : `https://${rawHost}`
    return html.replaceAll('%OG_BASE_URL%', base)
  },
})

export default defineConfig({
  plugins: [react(), injectOgBaseUrl()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})
