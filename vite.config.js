import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import app from './server/app.js';

function apiPlugin() {
  return {
    name: 'api-server',
    configureServer(server) {
      server.middlewares.use(app);
    }
  };
}

export default defineConfig({
  plugins: [react(), apiPlugin()],
  server: {
    port: 5173,
    host: true
  }
});
