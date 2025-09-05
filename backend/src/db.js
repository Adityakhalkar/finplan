// src/db.js
const mysql = require("mysql2/promise");
const { DB_HOST, DB_USER, DB_PASS, DB_NAME } = require("./config");

const pool = mysql.createPool({
  host: DB_HOST || "localhost",
  user: DB_USER || "root",
  password: DB_PASS || "",
  database: DB_NAME || "mavericks",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: "+00:00"
});

module.exports = pool;
