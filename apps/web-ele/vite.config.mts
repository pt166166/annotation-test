import { fileURLToPath } from 'node:url'

import { defineConfig } from '@vben/vite-config'

import ElementPlus from 'unplugin-element-plus/vite'

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      plugins: [
        ElementPlus({
          format: 'esm',
        }),
      ],
      resolve: {
        alias: {
          '#': fileURLToPath(new URL('src', import.meta.url)),
          '@': fileURLToPath(new URL('src', import.meta.url)),
        },
      },
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
            // mock代理目标地址
            // target: 'http://localhost:5320/api',
            target: 'http://139.224.102.250:8000/api',
            ws: true,
          },
          '/asset': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/asset/, ''),
            target: 'http://139.224.102.250:8000/asset',
            ws: true,
          },
          '/tasks': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/tasks/, ''),
            target: 'http://101.132.65.225:8333/tasks',
            ws: true,
          },
        },
      },
    },
  }
})
