import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import { app } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import { initSocket } from './sockets/orderSocket';

const bootstrap = async () => {
  await connectDB();
  const httpServer = createServer(app);
  const io = new SocketServer(httpServer, { cors: { origin: env.corsOrigin } });
  initSocket(io);

  httpServer.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API running on port ${env.port}`);
  });
};

bootstrap();
