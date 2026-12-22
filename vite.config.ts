import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig({
      server: {
        port: 3000,
        host: '0.0.0.0',
        allowedHosts: true,
      },
      plugins: [
        react(),
        nodePolyfills({
          include: ['stream'],
          globals: {
            Buffer: true,
            global: true,
            process: true,
          },
        }),
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      optimizeDeps: {
        exclude: ['firebase', 'firebase/app', 'firebase/auth', 'firebase/firestore']
      },
      build: {
        chunkSizeWarningLimit: 1500,
        rollupOptions: {
          output: {
            manualChunks: {
              pdfjs: ['pdfjs-dist'],
              docx: ['docx'],
              xlsx: ['xlsx', 'xlsx-js-style'],
              jspdf: ['jspdf', 'jspdf-autotable']
            }
          }
        }
      }
});
