import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import pkg from './package.json' with { type: 'json' };

// Relative base so it works out-of-the-box on any GitHub Pages repository name or custom domain
const base = './';

const build = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.GITHUB_SHA?.slice(0, 7) ?? '2026';

const versionFile: Plugin = {
  name: 'version-file',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version: pkg.version, build }) });
  },
};

const htmlVersion: Plugin = {
  name: 'html-version',
  transformIndexHtml: (html) => html.replace('%APP_VERSION%', pkg.version),
};

const spaFallback: Plugin = {
  name: 'spa-fallback',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const index = bundle['index.html'];
      if (index?.type === 'asset') this.emitFile({ type: 'asset', fileName: '404.html', source: index.source });
    },
  },
};

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __APP_BUILD__: JSON.stringify(build) },
  plugins: [
    react(),
    spaFallback,
    versionFile,
    htmlVersion,
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-64.png', 'regalo-navidad.jpg', 'sajama-bolivia.jpg'],
      manifest: {
        name: 'Faith & Code · Rebeca',
        short_name: 'Faith & Code',
        description: 'Crea con propósito. Un espacio personal para crecer en fe y desarrollo web.',
        lang: 'es',
        categories: ['books', 'education', 'productivity', 'developer'],
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f3eee4',
        theme_color: '#f3eee4',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,woff2}'],
        globIgnores: ['404.html'],
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/xrefs/'),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'xrefs' },
          },
        ],
      },
    }),
  ],
});
