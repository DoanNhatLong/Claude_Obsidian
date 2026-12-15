import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// API keys live in the vault root .env file, shared with tools/ and test/.
const vaultRoot = fileURLToPath(new URL('..', import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, vaultRoot, '')

  return {
    plugins: [react()],
    // Restarts the dev server when the vault .env changes.
    envDir: vaultRoot,
    define: {
      __GROQ_MODEL__: JSON.stringify(env.GROQ_MODEL ?? ''),
    },
    server: {
      port: 5174,
      strictPort: true,
      proxy: {
        // The key is added here, on the server side, so it never reaches the browser.
        '/api/groq': {
          target: 'https://api.groq.com',
          changeOrigin: true,
          rewrite: (path) => path.replace('/api/groq', '/openai/v1'),
          headers: { Authorization: `Bearer ${env.GROQ_API_KEY ?? ''}` },
        },
      },
    },
  }
})
