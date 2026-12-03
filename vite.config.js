import { defineConfig } from 'vite'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

const blogPagesDir = resolve(root, 'pages/blog')

const blogPageInputs = existsSync(blogPagesDir)
  ? Object.fromEntries(
      readdirSync(blogPagesDir)
        .filter((file) => file.endsWith('.html'))
        .map((file) => [
          `blog/${file.replace(/\.html$/, '')}`,
          resolve(blogPagesDir, file)
        ])
    )
  : {}

const designPagesDir = resolve(root, 'pages/designs')

const designPageInputs = existsSync(designPagesDir)
  ? Object.fromEntries(
      readdirSync(designPagesDir)
        .filter((file) => file.endsWith('.html'))
        .map((file) => [
          `designs/${file.replace(/\.html$/, '')}`,
          resolve(designPagesDir, file)
        ])
    )
  : {}

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        cart: resolve(root, 'cart.html'),
        wishlist: resolve(root, 'wishlist.html'),
        ourHistory: resolve(root, 'our-history.html'),
        whyMohiniraj: resolve(root, 'why-mohiniraj.html'),
        contact: resolve(root, 'contact.html'),
        blog: resolve(root, 'blog.html'),
        designs: resolve(root, 'designs.html'),
        ...blogPageInputs,
        ...designPageInputs,
      },
    },
  },
})