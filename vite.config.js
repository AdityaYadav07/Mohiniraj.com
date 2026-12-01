import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        ourHistory: resolve(root, 'our-history.html'),
        whyMohiniraj: resolve(root, 'why-mohiniraj.html'),
      },
    },
  },
})
