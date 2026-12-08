import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const nodeModules = path.resolve(__dirname, 'node_modules');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'echarts', 'echarts-for-react'],
    alias: {
      echarts: path.join(nodeModules, 'echarts'),
      'echarts-for-react': path.join(nodeModules, 'echarts-for-react'),
    },
  },
  server: {
    fs: {
      // Izinkan dev server menyajikan file dari folder induk (edu-map/)
      allow: [path.resolve(__dirname, '..')],
    },
  },
});