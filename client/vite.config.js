import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Forward /api requests to Express, so CORS is not needed
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:5000' } },
});
