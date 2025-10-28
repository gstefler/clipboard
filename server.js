const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const PORT = process.env.PORT || 3000;

// Store the clipboard content in memory
let clipboardContent = '';

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New client connected');
  
  // Send current clipboard content to newly connected client
  socket.emit('clipboard-update', clipboardContent);
  
  // Handle clipboard updates from clients
  socket.on('clipboard-change', (data) => {
    clipboardContent = data;
    // Broadcast to all clients except sender
    socket.broadcast.emit('clipboard-update', clipboardContent);
  });
  
  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Clipboard server running on port ${PORT}`);
  console.log(`📋 Access at: http://localhost:${PORT}`);
});
