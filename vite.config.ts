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
    proxy: {
      '/mcp-bridge': {
        target: 'http://0.0.0.0:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/mcp-bridge/, ''),
      },
      '/llm-proxy': {
        target: 'https://7tytgp65rwlpiukt75qyprc4pq0wjuww.lambda-url.ap-southeast-2.on.aws',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/llm-proxy/, ''),
      },
    },
  } : {
    host: '127.0.0.7',
    port: 80,
    proxy: {
      '/mcp-bridge': {
        target: 'http://0.0.0.0:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/mcp-bridge/, ''),
      },
      '/llm-proxy': {
        target: 'https://7tytgp65rwlpiukt75qyprc4pq0wjuww.lambda-url.ap-southeast-2.on.aws',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/llm-proxy/, ''),
      },
    },
  },
  define: {
    appVersion: JSON.stringify(pkg.version),
  },
})
