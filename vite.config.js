import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Only an opaque public form ID may enter the browser bundle.
  const id =
    loadEnv(mode, process.cwd(), 'FORMSUBMIT_').FORMSUBMIT_ID?.trim() ??
    'f33e3c406b364bcfcfade63a98dab657'
  if (id && !/^[a-zA-Z0-9_-]+$/.test(id)) {
    throw new Error(
      'FORMSUBMIT_ID must be the public form ID only. Remove any email address or URL.'
    )
  }
  return {
    define: {
      'import.meta.env.FORMSUBMIT_ID': JSON.stringify(id),
    },
    plugins: [react()],
    server: {
      port: 3000,
      strictPort: true,
    },
    test: {
      environment: 'jsdom',
      setupFiles: './tests/setup.js',
    },
  }
})
