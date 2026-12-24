import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: true },
  build: { rollupOptions: { output: { manualChunks(id) { if (id.includes('@supabase')) return 'supabase'; if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'; if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react'; } } } },
})
