import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@netlify/vite-plugin-tanstack-start';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const rootDir = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  plugins:[tanstackStart(), react(), tailwindcss(), netlify()],
  resolve:{alias:{'@':resolve(rootDir,'src')}},
  server:{host:'0.0.0.0'},
});
