import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { config } from './config/env.js';
import { connectDB } from './config/database.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';

// Routes
import authRoutes from './routes/authRoutes.js';
import testRoutes from './routes/testRoutes.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: config.socket.corsOrigin,
    methods: ['GET', 'POST']
  }
});

// Make io globally available for notifications
global.io = io;

// Middleware
app.use(cors({
  origin: config.server.frontendUrl,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'EcoMentor API is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tests', testRoutes);

// Socket.IO for real-time features
io.on('connection', (socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  // Join user-specific room
  socket.on('join', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  // Community chat
  socket.on('chat:message', async (data) => {
    try {
      // Broadcast to all users
      io.emit('chat:newMessage', data);
    } catch (error) {
      console.error('Chat message error:', error);
    }
  });

  // Typing indicator
  socket.on('chat:typing', (data) => {
    socket.broadcast.emit('chat:userTyping', data);
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = config.server.port;

connectDB().then(() => {
  httpServer.listen(PORT, () => {
    console.log(`
🚀 EcoMentor Server Running
📍 Port: ${PORT}
🌍 Environment: ${config.server.env}
🔗 Frontend: ${config.server.frontendUrl}
    `);
  });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  httpServer.close(() => process.exit(1));
});
