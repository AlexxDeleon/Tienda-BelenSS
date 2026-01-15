const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Molly22.",
  database: "tienda_belen"
});

db.connect((err) => {
  if (err) {
    console.error("Error conectando a MySQL", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

module.exports = db;
