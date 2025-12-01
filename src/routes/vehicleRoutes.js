const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');

// Definição das rotas CRUD de veículos
router.get('/', vehicleController.getAll);       // Listar
router.post('/', vehicleController.create);      // Criar
router.put('/:id', vehicleController.update);    // Atualizar
router.delete('/:id', vehicleController.delete); // Deletar

module.exports = router;