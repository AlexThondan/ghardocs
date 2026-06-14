import vitePkg from './node_modules/vite/index.cjs';

const { createServer } = vitePkg;

const server = await createServer({
  root: process.cwd(),
  server: {
    port: 5173,
    host: '0.0.0.0'
  }
});

await server.listen();
server.printUrls();
