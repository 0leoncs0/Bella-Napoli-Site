const PedidoModel = require("../models/pedidoModel");
const CartModel = require("../models/cartModel");

/**
 * pedidosController.js
 */

const PedidosController = {
  /**
   * GET /api/pedidos
   */
  listar(req, res) {
    PedidoModel.getAll((err, pedidos) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      res.json({
        success: true,
        data: pedidos
      });
    });
  },

  /**
   * POST /api/pedidos
   */
  criar(req, res) {
    const { endereco, pagamento } = req.body;

    const itens = CartModel.getItens(req.session);
    const total = CartModel.getTotal(req.session);

    if (!itens.length) {
      return res.status(400).json({
        success: false,
        message: "Carrinho vazio."
      });
    }

    PedidoModel.criar(
      {
        itens,
        total,
        endereco,
        pagamento
      },
      (err, pedido) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: err.message
          });
        }

        CartModel.limpar(req.session);

        res.status(201).json({
          success: true,
          data: pedido,
          message: "Pedido confirmado! 🍕"
        });
      }
    );
  },

  /**
   * GET /api/pedidos/:id
   */
  detalhe(req, res) {
    PedidoModel.getById(req.params.id, (err, pedido) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      if (!pedido) {
        return res.status(404).json({
          success: false,
          message: "Pedido não encontrado."
        });
      }

      res.json({
        success: true,
        data: pedido
      });
    });
  }
};

module.exports = PedidosController;