const CartModel = require("../models/cartModel");

/**
 * carrinhoController.js
 */

const CarrinhoController = {
  /**
   * GET /api/carrinho
   */
  listar(req, res) {
    try {
      const itens = CartModel.getItens(req.session);

      const total = CartModel.getTotal(req.session);

      res.json({
        success: true,
        data: {
          itens,
          total
        }
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  },

  /**
   * POST /api/carrinho
   */
  adicionar(req, res) {
    try {
      const {
        produto,
        quantidade,
        adicionais,
        precoTotal
      } = req.body;

      const itens = CartModel.adicionar(
        req.session,
        {
          produto,
          quantidade,
          adicionais,
          precoTotal
        }
      );

      const total = CartModel.getTotal(req.session);

      res.status(201).json({
        success: true,
        data: {
          itens,
          total
        },
        message: "Item adicionado ao carrinho."
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  },

  /**
   * DELETE /api/carrinho/:index
   */
  remover(req, res) {
    try {
      const itens = CartModel.remover(
        req.session,
        req.params.index
      );

      const total = CartModel.getTotal(req.session);

      res.json({
        success: true,
        data: {
          itens,
          total
        },
        message: "Item removido."
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message
      });
    }
  },

  /**
   * DELETE /api/carrinho
   */
  limpar(req, res) {
    try {
      CartModel.limpar(req.session);

      res.json({
        success: true,
        message: "Carrinho limpo."
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
};

module.exports = CarrinhoController;