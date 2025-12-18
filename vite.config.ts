
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Fixed: Removed the manual process.env.API_KEY definition as it is injected automatically by the platform.
  // This also fixes the TypeScript error where 'process.cwd()' was not recognized on the process object in this environment.
  build: {
    outDir: 'dist',
  }
});
