import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // Fonts stay as real files, never inlined as data: URLs, so the strict CSP (font-src 'self') allows them.
  build: { assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined) },
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
});
