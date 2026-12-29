import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    // "api" is the name of the API service in compose.yaml
    proxy: { '/api': 'http://api:3333' },
  },
});
