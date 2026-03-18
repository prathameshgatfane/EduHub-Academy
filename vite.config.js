import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    }
  },
  server: {
    port: 5173,
    host: true,  // ✅ Network access (phone/laptop)
    hmr: {
      overlay: false  // ✅ DISABLES popup errors!
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,  // ✅ Better error debugging
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  },
  css: {
    devSourcemap: true  // ✅ CSS debugging
  }
})
