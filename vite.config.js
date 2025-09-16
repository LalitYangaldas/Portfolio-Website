// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split code by vendor libraries
        manualChunks: {
          vendor: ['react', 'react-dom'],
          three: [
            'three',
            '@react-three/fiber',
            '@react-three/drei',
            'three-stdlib'
          ],
          ui: ['lucide-react', 'framer-motion'], // if using icons/animations
          state: ['zustand'], // or redux, etc.
        },
      },
    },
    // Optional: increase warning threshold temporarily
    chunkSizeWarningLimit: 1000, // in KB (was 500)
  },
});