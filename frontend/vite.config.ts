import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    // Target modern browsers — smaller, faster bundles
    target: 'es2020',

    // Raise the warning threshold slightly (GSAP is intentionally large)
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        /**
         * Manual chunk splitting keeps vendor code separate from app code
         * so returning visitors only re-download what actually changed.
         */
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap':  ['gsap'],
        },

        // Content-hash file names for long-term caching
        chunkFileNames:  'assets/js/[name]-[hash].js',
        entryFileNames:  'assets/js/[name]-[hash].js',
        assetFileNames:  'assets/[ext]/[name]-[hash].[ext]',
      },
    },

    // Minify with esbuild (default) — fast and effective
    minify: 'esbuild',

    // Generate source maps for debugging (remove in ultra-prod if size matters)
    sourcemap: false,

    // CSS code splitting — each chunk only loads the CSS it needs
    cssCodeSplit: true,
  },
})
