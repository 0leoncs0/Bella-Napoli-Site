const express = require('express');
const router = express.Router();
const PedidosController = require('../controllers/pedidosController');

// GET  /api/pedidos      → listar todos os pedidos
// POST /api/pedidos      → criar novo pedido
// GET  /api/pedidos/:id  → detalhar pedido específico

router.get('/',    PedidosController.listar);
router.post('/',   PedidosController.criar);
router.get('/:id', PedidosController.detalhe);

module.exports = router;
