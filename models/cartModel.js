/**
 * cartModel.js
 * Gerencia o carrinho por sessão.
 */

const CartModel = {
  /**
   * Inicializa carrinho
   */
  _init(session) {
    if (!session.cart) {
      session.cart = { itens: [] };
    }
  },

  /**
   * Retorna itens
   */
  getItens(session) {
    this._init(session);
    return session.cart.itens;
  },

  /**
   * Adiciona item
   */
  adicionar(session, item) {
    this._init(session);

    if (
      !item.produto ||
      !item.quantidade ||
      item.precoTotal === undefined
    ) {
      throw new Error(
        "Item inválido: produto, quantidade e precoTotal são obrigatórios."
      );
    }

    const novoItem = {
      produto: item.produto,
      quantidade: Number(item.quantidade),
      adicionais: item.adicionais || [],
      precoTotal: Number(item.precoTotal)
    };

    session.cart.itens.push(novoItem);

    return session.cart.itens;
  },

  /**
   * Remove item
   */
  remover(session, index) {
    this._init(session);

    const idx = Number(index);

    if (
      idx < 0 ||
      idx >= session.cart.itens.length
    ) {
      throw new Error("Índice inválido.");
    }

    session.cart.itens.splice(idx, 1);

    return session.cart.itens;
  },

  /**
   * Total do carrinho
   */
  getTotal(session) {
    this._init(session);

    return session.cart.itens.reduce(
      (sum, item) => sum + Number(item.precoTotal),
      0
    );
  },

  /**
   * Limpa carrinho
   */
  limpar(session) {
    this._init(session);

    session.cart.itens = [];
  }
};

module.exports = CartModel;