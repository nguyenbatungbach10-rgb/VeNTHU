import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const demoBackend = fileURLToPath(new URL('./demo/firebase-demo.js', import.meta.url));

// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
  // `npm run demo`: run the site on sample data, without Firebase keys. Dev server only.
  const demo = mode === 'demo' && command === 'serve';
  return {
    plugins: [react()],
    resolve: demo ? { alias: [{ find: /^firebase\/(app|auth|firestore|firestore\/lite)$/, replacement: demoBackend }] } : {},
    define: demo
      ? {
          'import.meta.env.VITE_FIREBASE_API_KEY': '"demo"',
          'import.meta.env.VITE_FIREBASE_PROJECT_ID': '"demo"',
        }
      : {},
  };
});
