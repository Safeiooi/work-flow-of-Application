import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, copyFileSync, cpSync } from 'node:fs'
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'preserve-lessons',
      closeBundle() {
        for (const name of readdirSync('.'))
          if (name !== 'index.html' && /\.(html|js|css|svg)$/.test(name))
            copyFileSync(name, 'dist/' + name)
        cpSync('assets', 'dist/assets', { recursive: true })
      }
    }
  ]
})
