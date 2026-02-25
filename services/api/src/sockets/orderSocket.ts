import { Server } from 'socket.io';

let io: Server;

export const initSocket = (server: Server) => {
  io = server;
  io.on('connection', (socket) => {
    socket.on('join:order', (orderId: string) => socket.join(`order:${orderId}`));
  });
};

export const emitOrderUpdate = (orderId: string, status: string, riderId?: string) => {
  if (!io) return;
  io.to(`order:${orderId}`).emit('order:update', { orderId, status, riderId, updatedAt: new Date() });
};
