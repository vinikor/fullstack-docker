import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'api-middleware',
      configureServer(server) {
        server.middlewares.use('/api', (req, res) => {
          res.setHeader('Content-Type', 'text/plain')
          res.end('hello world')
        })
      }
    }
  ]
})
