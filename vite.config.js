import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    sourcemap: false,
    cssMinify: true,
    // Target modern browsers only — reduces polyfill overhead significantly
    target: ['chrome90', 'firefox90', 'safari14', 'edge90'],
    // Report compressed size adds time — skip in production pipeline
    reportCompressedSize: false,
    // Increase warning limit for Three.js chunks which are legitimately large
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Core React — always cached separately
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor'
          // Framer Motion — heavy animation library
          if (id.includes('node_modules/framer-motion')) return 'motion'
          // Three.js + react-three ecosystem — by far the heaviest chunk
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three') ||
            id.includes('node_modules/troika') ||
            id.includes('node_modules/draco3d')
          ) return 'three'
          // Icon set — tree-shaken but still sizeable
          if (id.includes('node_modules/react-icons')) return 'icons'
          // Utilities
          if (id.includes('node_modules/lenis') || id.includes('node_modules/clsx') || id.includes('node_modules/gsap')) return 'utils'
        },
      },
    },
  },
}))
