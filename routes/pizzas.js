const express = require('express');
const router = express.Router();
const PizzasController = require('../controllers/pizzasController');

// GET /api/pizzas/categorias  ← deve vir ANTES de /:id
router.get('/categorias', PizzasController.categorias);

// GET /api/pizzas?categoria=Salgadas
router.get('/', PizzasController.listar);

// GET /api/pizzas/:id
router.get('/:id', PizzasController.detalhe);

module.exports = router;
