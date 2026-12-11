import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The live site (Vercel production, built from main) shows the Coming Soon page.
// Every other build (dev branch previews, PR previews, local dev) shows the full lobby.
// To launch for real, change this to `false`.
const comingSoon = process.env.VERCEL_ENV === 'production'

export default defineConfig({
  define: { __COMING_SOON__: JSON.stringify(comingSoon) },
  plugins: [react(), tailwindcss()],
})
