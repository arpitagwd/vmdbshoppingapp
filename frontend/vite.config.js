import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config with a proxy so frontend can call /api directly during dev
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: "http://shopsybackendcont:5000",
        changeOrigin: true,
      },
    },
  },
});
