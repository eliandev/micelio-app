import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Config mínima: React + build estático (ideal para Vercel/Netlify).
// base '' => rutas relativas, así el build funciona en cualquier subcarpeta.
export default defineConfig({
  plugins: [react()],
  base: '',
})
