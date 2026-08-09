import express from 'express';
import http from 'http';
import { registerRoutes } from './routes';

const app: express.Application = express();
app.use(express.json());

const server: http.Server = http.createServer(app);

registerRoutes(server, app)
  .then(() => {
    const PORT = process.env.PORT || 3000;
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to register routes:', err);
  });
