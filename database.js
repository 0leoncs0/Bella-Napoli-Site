const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "delivery"
});

connection.connect((err) => {
  if (err) {
    console.log("Erro ao conectar no banco:", err);
    return;
  }

  console.log("MySQL conectado!");
});

module.exports = connection;