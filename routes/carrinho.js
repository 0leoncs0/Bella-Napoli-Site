const express = require('express');
const router = express.Router();
const CarrinhoController = require('../controllers/carrinhoController');

// GET  /api/carrinho         → listar itens
// POST /api/carrinho         → adicionar item
// DELETE /api/carrinho       → limpar carrinho
// DELETE /api/carrinho/:index → remover item por índice

router.get('/',          CarrinhoController.listar);
router.post('/',         CarrinhoController.adicionar);
router.delete('/',       CarrinhoController.limpar);
router.delete('/:index', CarrinhoController.remover);

module.exports = router;
