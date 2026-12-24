import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (id.includes('framer-motion')) return 'vendor-motion';
                if (id.includes('lucide-react')) return 'vendor-icons';
                if (
                  id.includes('react-router') ||
                  id.includes('@remix-run') ||
                  id.includes('react-dom') ||
                  id.includes('/react/')
                ) {
                  return 'vendor-react';
                }
              }
            },
          },
        },
      },
}));
