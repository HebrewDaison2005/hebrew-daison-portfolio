import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base path ensures assets resolve cleanly on GitHub Pages subpaths and root domains.
export default defineConfig({
  plugins: [react()],
  base: './',
});
