import { defineConfig } from 'vite';

export default defineConfig({
  root: 'docs',
  appType: 'mpa',
  server: {
    port: 8080,
    headers: {
      'Cache-Control': 'no-store'
    }
  },
  plugins: [
    {
      name: 'reload-docs',
      configureServer(server) {
        let timer;
        const reload = (file) => {
          if (!file.endsWith('.html')) {
            return;
          }
          clearTimeout(timer);
          timer = setTimeout(() => {
            server.ws.send({ type: 'full-reload' });
          }, 300);
        };
        server.watcher.on('change', reload);
        server.watcher.on('add', reload);
      }
    }
  ]
});
