const PizzaModel = require("../models/pizzaModel");

/**
 * pizzasController.js
 */

const PizzasController = {
  /**
   * GET /api/pizzas
   */
  listar(req, res) {
    PizzaModel.getAll((err, pizzas) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      res.json({
        success: true,
        data: pizzas
      });
    });
  },

  /**
   * GET /api/pizzas/categorias
   */
  categorias(req, res) {
    PizzaModel.getCategorias((err, categorias) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      res.json({
        success: true,
        data: categorias
      });
    });
  },

  /**
   * GET /api/pizzas/:id
   */
  detalhe(req, res) {
    PizzaModel.getById(req.params.id, (err, pizza) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      if (!pizza) {
        return res.status(404).json({
          success: false,
          message: "Produto não encontrado."
        });
      }

      res.json({
        success: true,
        data: pizza
      });
    });
  }
};

module.exports = PizzasController;