import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// O protótipo importa o design system direto do código-fonte, sem cópia nem pacote publicado:
// `@clube-do-jogo/design-system` aponta para design-system/src.
export default defineConfig({
  root: path('.'),
  base: './',
  // Fontes e capas de jogos vêm da mesma pasta pública do Storybook.
  publicDir: path('../design-system/public'),
  plugins: [react()],
  resolve: {
    alias: [{ find: /^@clube-do-jogo\/design-system/, replacement: path('../design-system/src') }],
  },
  server: {
    port: 5173,
    fs: { allow: [path('..')] },
  },
  build: {
    outDir: path('../dist/prototype'),
    emptyOutDir: true,
  },
});
