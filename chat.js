// chat.js
module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Nouvelle connexion WebSocket :', socket.id);

    // Exemple : réception d'un message du client
    socket.on('sendMessage', (data) => {
      console.log('Message reçu :', data);
      // Réémettre le message à tous les clients connectés
      io.emit('receiveMessage', data);
    });

    socket.on('disconnect', () => {
      console.log('Un utilisateur s\'est déconnecté :', socket.id);
    });
  });
};
