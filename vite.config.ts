import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Trois pages HTML indépendantes : chacune a son propre titre et sa description pour Google.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        rollupOptions: {
          input: ['index.html', 'mentions-legales/index.html', 'confidentialite/index.html'],
        },
      },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
    env: { VITE_FORM_ENDPOINT: '', VITE_AFFICHER_PROVISOIRE: 'false' },
  },
}))
