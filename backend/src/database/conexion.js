const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const db = new Database(path.join(__dirname, "../../pedidos.db"));

const archivoSQL = path.join(__dirname, "../../bd/bd.sql");
const sql = fs.readFileSync(archivoSQL, "utf8");

db.exec(sql);

module.exports = db;

