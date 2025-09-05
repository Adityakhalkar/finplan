// src/models/refreshToken.model.js
const pool = require("../db");

async function insertToken({ userId, tokenHash, expiresAt }) {
  return pool.query("INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)", [userId, tokenHash, expiresAt]);
}

async function findByUserIdOrdered(userId) {
  const [rows] = await pool.query("SELECT id, token_hash, expires_at, revoked, created_at FROM refresh_tokens WHERE user_id = ? ORDER BY created_at DESC", [userId]);
  return rows;
}

async function revokeById(id) {
  return pool.query("UPDATE refresh_tokens SET revoked = 1 WHERE id = ?", [id]);
}

async function revokeAllForUser(userId) {
  return pool.query("UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?", [userId]);
}

module.exports = { insertToken, findByUserIdOrdered, revokeById, revokeAllForUser };
