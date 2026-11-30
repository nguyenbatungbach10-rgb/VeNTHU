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
    // The kite-cloth prints stay separate files, so a page downloads only the departments it shows
    // (inlined, all 43 would be in the stylesheet every page waits for).
    build: { assetsInlineLimit: (file) => (/[\\/]cloth-[\w-]+\.svg$/.test(file) ? false : undefined) },
    resolve: demo ? { alias: [{ find: /^firebase\/(app|auth|firestore|firestore\/lite)$/, replacement: demoBackend }] } : {},
    define: demo
      ? {
          'import.meta.env.VITE_FIREBASE_API_KEY': '"demo"',
          'import.meta.env.VITE_FIREBASE_PROJECT_ID': '"demo"',
        }
      : {},
  };
});
