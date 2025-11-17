const sequelize = require('./config/sequelize');
const Utilisateur = require('./models/Utilisateur');

// Synchroniser le modèle avec la base de données
sequelize.sync().then(() => {
  console.log('Base de données synchronisée');
}).catch(err => {
  console.error('Erreur de synchronisation de la base de données : ', err);
});
