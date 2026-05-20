const express = require("express");
const cors = require("cors");
const path = require("path");
const session = require("express-session");

const pizzasRoutes = require("./routes/pizzas");
const carrinhoRoutes = require("./routes/carrinho");
const pedidosRoutes = require("./routes/pedidos");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  session({
    secret: "delivery_secret",
    resave: false,
    saveUninitialized: true
  })
);

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/pizzas", pizzasRoutes);
app.use("/api/carrinho", carrinhoRoutes);
app.use("/api/pedidos", pedidosRoutes);

app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Servidor rodando em http://localhost:${PORT}`
  );
});