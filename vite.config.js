import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [react()],
    // A prévia (hash router) usa caminhos relativos; o site final usa a raiz do domínio.
    base: env.VITE_HASH_ROUTER ? './' : '/',
    // Na prévia, imagens e fontes vão embutidas no próprio arquivo.
    build: { assetsInlineLimit: env.VITE_HASH_ROUTER ? 10_000_000 : 4096 },
  }
})
