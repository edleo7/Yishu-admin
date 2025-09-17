import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@arco-design': path.resolve(__dirname, './arco-design'),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          // 自定义主题变量
          'arcoblue-6': '#165dff',
        },
        javascriptEnabled: true,
      },
    },
  },
  server: {
    port: 5001,
    proxy: {
      '/api': {
        target: 'http://localhost:5002',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
