import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const pages = process.env.GITHUB_PAGES === 'true'

export default defineConfig({
  base: pages ? '/digital-cv/' : '/',
  plugins: [react()],
})
