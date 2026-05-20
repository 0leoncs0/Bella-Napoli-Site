/**
 * api.js — Camada de acesso à API REST do backend.
 * Centraliza todos os fetch() das páginas.
 */

const API_BASE = '/api';

const api = {
  // ─── Pizzas ─────────────────────────────────────────────
  async getPizzas(categoria = null) {
    const url = categoria && categoria !== 'Todos'
      ? `${API_BASE}/pizzas?categoria=${encodeURIComponent(categoria)}`
      : `${API_BASE}/pizzas`;
    const res = await fetch(url);
    return res.json();
  },

  async getPizza(id) {
    const res = await fetch(`${API_BASE}/pizzas/${id}`);
    return res.json();
  },

  async getCategorias() {
    const res = await fetch(`${API_BASE}/pizzas/categorias`);
    return res.json();
  },

  // ─── Carrinho ────────────────────────────────────────────
  async getCarrinho() {
    const res = await fetch(`${API_BASE}/carrinho`);
    return res.json();
  },

  async adicionarAoCarrinho(item) {
    const res = await fetch(`${API_BASE}/carrinho`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    return res.json();
  },

  async removerDoCarrinho(index) {
    const res = await fetch(`${API_BASE}/carrinho/${index}`, { method: 'DELETE' });
    return res.json();
  },

  async limparCarrinho() {
    const res = await fetch(`${API_BASE}/carrinho`, { method: 'DELETE' });
    return res.json();
  },

  // ─── Pedidos ─────────────────────────────────────────────
  async getPedidos() {
    const res = await fetch(`${API_BASE}/pedidos`);
    return res.json();
  },

  async criarPedido(dados) {
    const res = await fetch(`${API_BASE}/pedidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    return res.json();
  },
};
