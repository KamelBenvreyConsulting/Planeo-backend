// server.js
// server.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const path = require('path');
const bcrypt = require('bcrypt');

const sequelize = require('./config/sequelize');
const db = require('./config/connectDatabase');

const utilisateurRoute = require('./routes/Users');
const inscriptionRoute = require('./routes/inscription');

const app = express();
const port = process.env.PORT || 4000;

const server = http.createServer(app);

// Socket.io configuration
const socketIO = require('socket.io');
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const chatHandler = require('./chat');
chatHandler(io);

io.on('connection', (socket) => {
  console.log('Nouvelle connexion WebSocket :', socket.id);

  socket.on('sendMessage', (data) => {
    io.emit('receiveMessage', data);
  });

  socket.on('disconnect', () => {
    console.log('Déconnexion :', socket.id);
  });
});

// Middleware API
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes API
app.get('/api', (req, res) => {
  res.send({ message: 'Hello from the server!' });
});

app.use('/api/users', utilisateurRoute);
app.use('/api/inscription', inscriptionRoute);

// Database sync
require('./syncDatabase');

// ❌ IMPORTANT : plus de fallback vers React ici
// TON BACKEND NE SERT PLUS LE FRONTEND

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


