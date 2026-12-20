import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.js'

// /resume.json sai do mesmo módulo que alimenta a página e o PDF,
// então não existe uma segunda cópia dos dados para desatualizar.
function resumeJson() {
  const body = () => JSON.stringify(profile, null, 2) + '\n'
  return {
    name: 'resume-json',
    configureServer(server) {
      server.middlewares.use('/resume.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(body())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'resume.json', source: body() })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), resumeJson()],
})
