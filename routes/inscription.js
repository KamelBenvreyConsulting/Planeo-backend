const express = require('express');
const bcrypt = require('bcrypt');
const Utilisateur = require('../models/Utilisateur');
const router = express.Router();

// Route d'inscription
router.post('/inscription', async (req, res) => {
  const { email, motDePasse } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(motDePasse, 10);

    const utilisateur = await Utilisateur.create({
      email,
      motDePasse: hashedPassword,
    });

    console.log('mot de passe haché:', hashedPassword);
    res.status(201).json(utilisateur);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
