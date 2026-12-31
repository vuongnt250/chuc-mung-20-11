import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function subpageRedirectPlugin() {
  const redirectMiddleware = (req, res, next) => {
    if (req.url === '/2') {
      res.writeHead(302, { Location: '/2/' });
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'subpage-redirect',
    configureServer(server) {
      server.middlewares.use(redirectMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectMiddleware);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), subpageRedirectPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        surprise: resolve(__dirname, '2/index.html'),
      },
    },
  },
});
