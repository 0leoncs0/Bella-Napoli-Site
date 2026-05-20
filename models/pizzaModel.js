const connection = require("../database");

/**
 * pizzaModel.js
 * Responsável pelo acesso aos produtos no MySQL
 */

const PizzaModel = {
  /**
   * Lista todos os produtos
   */
  getAll(callback) {
    const sql = `
      SELECT 
        produtos.id,
        produtos.nome,
        produtos.descricao,
        produtos.preco,
        categorias.nome AS categoria
      FROM produtos
      INNER JOIN categorias
      ON produtos.categoria_id = categorias.id
    `;

    connection.query(sql, (err, results) => {
      if (err) {
        callback(err, null);
        return;
      }

      callback(null, results);
    });
  },

  /**
   * Busca produto por ID
   */
  getById(id, callback) {
    const sql = `
      SELECT 
        produtos.id,
        produtos.nome,
        produtos.descricao,
        produtos.preco,
        categorias.nome AS categoria
      FROM produtos
      INNER JOIN categorias
      ON produtos.categoria_id = categorias.id
      WHERE produtos.id = ?
    `;

    connection.query(sql, [id], (err, results) => {
      if (err) {
        callback(err, null);
        return;
      }

      callback(null, results[0]);
    });
  },

  /**
   * Lista categorias
   */
  getCategorias(callback) {
    connection.query(
      "SELECT * FROM categorias",
      (err, results) => {
        if (err) {
          callback(err, null);
          return;
        }

        callback(null, results);
      }
    );
  }
};

module.exports = PizzaModel;