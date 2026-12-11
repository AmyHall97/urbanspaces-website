import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

// Rewrites /price-guide and /guide-price to /price-guide.html so Page 2 works
// in `npm run dev` (Bolt preview) and `npm run preview`, matching how the
// Cloudflare Worker serves it in production.
function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const [path, query = ''] = req.url.split('?');
    if (/^\/(price-guide|guide-price)\/?$/.test(path)) {
      req.url = '/price-guide.html' + (query ? `?${query}` : '');
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrls()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        priceGuide: resolve(root, 'price-guide.html'),
        guidePrice: resolve(root, 'guide-price.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
