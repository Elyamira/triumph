
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@netlify/vite-plugin-tanstack-start';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));

// Only enable Netlify integration during Netlify builds.
// Local development uses Vite directly.
const isNetlifyBuild = process.env.NETLIFY === 'true';

export default defineConfig({
  plugins: [
    tanstackStart(),
    react(),
    tailwindcss(),
    ...(isNetlifyBuild ? [netlify()] : []),
  ],
  resolve: {
    alias: {
      '@': resolve(rootDir, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
  },
});
