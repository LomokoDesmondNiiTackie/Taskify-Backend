import { Socket } from 'socket.io';
import { prisma } from '../../../config/prisma.db.serveless';
import { getIO } from '../../../config/socket';
import jwt from 'jsonwebtoken';

interface DecodedToken {
  id: string;
  email: string;
  iat: number;
  exp: number;
}

interface NotificationPayload {
  userId: string;
  message: string;
}


export const socketHandler = (): void => {
  const io = getIO();

  // Middleware-style authentication for sockets
  io.use((socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.split(' ')[1];

      if (!token) {
        return next(new Error('Authentication token missing'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as DecodedToken;
      (socket as any).user = decoded;
      next();
    } catch (err) {
      console.error('Socket authentication failed:', err);
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user;
    console.log(`✅ Socket connected: ${socket.id} | User: ${user?.id}`);

    // Automatically join user room
    socket.join(user.id);
    console.log(`User ${user.id} joined their room`);

    // Send test notification
    socket.on('notification', async ({ userId, message }: NotificationPayload) => {
      try {
        // Prevent impersonation
        if (user.id !== userId) {
          socket.emit('errorNotification', { message: 'Unauthorized: user mismatch' });
          return;
        }

        const notification = await prisma.notification.create({
          data: {
            userId,
            message,
            type: 'info',
          },
        });

        io.to(userId).emit('newNotification', notification);
        console.log(`Notification sent to user ${userId}`);
      } catch (error) {
        console.error('❌ Error creating notification:', error);
        socket.emit('errorNotification', { message: 'Failed to create notification.' });
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};