import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4200,
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 4096,
    sourcemap: false,
  },
  resolve: {
    alias: {
      '@': './src',
    },
  },
  server: {
    proxy: {
      '/api/v1/agent': {
        target: 'http://localhost:8080/api/v1/agent',
        changeOrigin: true,
      },
      '/ask-agent': {
        target: 'http://localhost:8080/api/v1/agent',
        rewritePath: (req) => req.path.replace('/ask-agent', ''),
        changeOrigin: true,
      },
    },
  },
  assetsInclude: ['src/**/*.d.ts'],
});