import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

/**
 * Publicada em https://novadimensaohub.com.br/proposta-julio-plano2027/ (ver docker-compose.yml).
 * O caminho base vale só no build de produção; o servidor de desenvolvimento continua na raiz.
 */
const PUBLIC_BASE = '/proposta-julio-plano2027/'

export default defineConfig(({ command, isPreview }) => ({
  // Build e `vite preview` usam o caminho publicado; `npm run dev` fica na raiz.
  base: command === 'build' || isPreview ? PUBLIC_BASE : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
}))
