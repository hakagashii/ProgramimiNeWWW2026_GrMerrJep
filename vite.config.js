import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Konfigurimi i Vite: përdorim plugin-in e React që konverton JSX në JavaScript.
export default defineConfig({
  plugins: [react()],
});
