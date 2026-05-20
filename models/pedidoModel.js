const connection = require("../database");

const PedidoModel = {
  /**
   * Retorna todos os pedidos
   */
  getAll(callback) {
    connection.query(
      "SELECT * FROM pedidos ORDER BY data_criacao DESC",
      (err, results) => {
        if (err) {
          callback(err, null);
          return;
        }

        callback(null, results);
      }
    );
  },

  /**
   * Cria um novo pedido
   */
  criar(dados, callback) {
    const pedido = {
      valor_total: Number(dados.total),
      endereco_entrega: dados.endereco,
      status_pedido: "pendente",
      data_criacao: new Date()
    };

    connection.query(
      `INSERT INTO pedidos
      (valor_total, endereco_entrega, status_pedido, data_criacao)
      VALUES (?, ?, ?, ?)`,
      [
        pedido.valor_total,
        pedido.endereco_entrega,
        pedido.status_pedido,
        pedido.data_criacao
      ],
      (err, result) => {
        if (err) {
          callback(err, null);
          return;
        }

        pedido.id = result.insertId;

        callback(null, pedido);
      }
    );
  },

  /**
   * Busca pedido por ID
   */
  getById(id, callback) {
    connection.query(
      "SELECT * FROM pedidos WHERE id = ?",
      [id],
      (err, results) => {
        if (err) {
          callback(err, null);
          return;
        }

        callback(null, results[0]);
      }
    );
  }
};

module.exports = PedidoModel;