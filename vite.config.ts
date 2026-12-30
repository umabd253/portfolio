import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Avoid Windows EBUSY crashes when large media files are copied/exported into public/
      ignored: ['**/public/videos/**', '**/public/thumbnails/**'],
    },
  },
});
