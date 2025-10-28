// server.js
import http from 'node:http';
import "dotenv/config";
import dotenv from 'dotenv';
import { initSocket } from './config/socket';

import app from './app';
dotenv.config();

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);


server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});