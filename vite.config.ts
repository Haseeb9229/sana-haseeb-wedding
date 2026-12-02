import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

// GitHub Pages serves from https://<user>.github.io/<repo>/
// Set VITE_BASE_PATH in CI, or replace 'sana-haseeb-wedding' with your repo name.
const base = process.env.VITE_BASE_PATH ?? '/sana-haseeb-wedding/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
