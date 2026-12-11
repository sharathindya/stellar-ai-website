import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

// US/India billing go-to-market page, ported from the Habibi `build:rcm` app.
// This site serves it at /billing/, so the default base is /billing/ and the
// files are written into the main publish directory. A separate host can still
// build a root-relative copy with RCM_BASE=/ and RCM_OUT set.
const siteDir = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.env.RCM_OUT
  ? path.resolve(process.env.RCM_OUT)
  : path.resolve(siteDir, '../../dist/apps/web/billing');

export default defineConfig({
  root: path.resolve(siteDir, 'rcm'),
  base: process.env.RCM_BASE || '/billing/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5174,
    strictPort: true,
  },
  build: {
    outDir,
    emptyOutDir: true,
  },
});
