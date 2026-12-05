import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// @ts-ignore - no @types/node in this project; the imports are runtime-only.
import { readFileSync } from 'node:fs'
// @ts-ignore - no @types/node in this project; the imports are runtime-only.
import { join } from 'node:path'

function liveStatePlugin(): Plugin {
  return {
    name: 'live-state-no-store',
    configureServer(server) {
      server.middlewares.use((req: any, res: any, next: any) => {
        const path = req.url?.split('?')[0]
        if (path !== '/live-state.json') return next()
        try {
          const file = readFileSync(join(server.config.root, 'public', 'live-state.json'))
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('Cache-Control', 'no-store')
          res.end(file)
        } catch {
          next()
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), liveStatePlugin()],
  server: {
    watch: {
      ignored: (path: string) => path.replace(/\\/g, '/').endsWith('/public/live-state.json'),
    },
  },
})
