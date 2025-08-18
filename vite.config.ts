import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import pkg from './package.json';

// check if current machine is running on macos
const isMac = process.platform === 'darwin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    extensions: ['.ts', '.js', '.vue'],
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: isMac ? {
  } : {
    host: '127.0.0.7',
    port: 80
  },
  define: {
    appVersion: JSON.stringify(pkg.version),
  },
})
