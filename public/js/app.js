const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');

const pizzasRoutes = require('./routes/pizzas');
const carrinhoRoutes = require('./routes/carrinho');
const pedidosRoutes = require('./routes/pedidos');

const app = express();

// ─── Middlewares ────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sessão para manter carrinho e pedidos por usuário
app.use(session({
  secret: 'bella-napoli-secret-2024',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24h
}));

// Arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// ─── Rotas da API ────────────────────────────────────────────────────────────
app.use('/api/pizzas', pizzasRoutes);
app.use('/api/carrinho', carrinhoRoutes);
app.use('/api/pedidos', pedidosRoutes);

// ─── Fallback para SPA ───────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

module.exports = app;
