const express = require('express');
const bcrypt = require('bcrypt');
const Utilisateur = require('../models/Utilisateur');
const router = express.Router();


// Route de connexion
router.post('/connexion', async (req, res) => {
  const { email, motDePasse } = req.body; // Utiliser password

  try {
    console.log('Email reçu:', email);
    console.log('Password reçu:', motDePasse);

    const utilisateur = await Utilisateur.findOne({ where: { email } });
    console.log('Utilisateur trouvé:', utilisateur);

    if (!utilisateur) {
      return res.status(400).json({ error: 'Utilisateur non trouvé' });
    }
    console.log('Mot de passe stocké:', utilisateur.motDePasse);


    // Comparaison des mots de passe avec bcrypt
    bcrypt.compare(motDePasse, utilisateur.motDePasse, (err, result) => {
      if (err) {
        console.error('Erreur lors de la comparaison des mots de passe:', err);
        return res.status(500).json({ error: 'Erreur lors de la comparaison des mots de passe' });
      }
      console.log('le mot de passe saisi:',motDePasse);
      console.log('le résultat:',result);

      if (result) {
        console.log('Mot de passe correct');
        res.status(200).json({ message: 'Connexion réussie' });
      } else {
        console.log('Mot de passe incorrect');
        res.status(400).json({ error: 'Mot de passe incorrect' });
      }
    });
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

