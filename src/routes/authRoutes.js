const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Definição das rotas de autenticação
router.post('/register', authController.register); // Cadastro
router.post('/login', authController.login);       // Login

module.exports = router;