import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Assets in /public are served from the site root (e.g. /background.jpg).
  server: {
    host: '127.0.0.1',
    port: 8770,
  },
});
