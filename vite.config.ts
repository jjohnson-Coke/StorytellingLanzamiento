import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Si existe public/assets/mascota.png se usa; si no, el SVG de respaldo.
const hasMascotPng = existsSync(resolve(__dirname, 'public/assets/mascota.png'));

export default defineConfig({
  base: '/',
  define: {
    __MASCOT_SRC__: JSON.stringify(hasMascotPng ? '/assets/mascota.png' : '/assets/mascota.svg'),
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
  },
});
