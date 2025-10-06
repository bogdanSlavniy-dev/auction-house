import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/lots': {
        target: 'https://sttrafficplatformassets.blob.core.windows.net/traffic-assets',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/lots/, '/lots.json'),
      },
    },
  },
});
