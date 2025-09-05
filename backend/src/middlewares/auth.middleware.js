// src/middlewares/auth.middleware.js
const { verifyAccessToken } = require("../utils/tokens.util");
const { findById } = require("../models/user.model");

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "Missing authorization" });
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ error: "Invalid authorization header" });

    const token = parts[1];
    let payload;
    try {
      payload = await verifyAccessToken(token);
    } catch (e) {
      return res.status(401).json({ error: "Invalid or expired access token" });
    }

    const users = await findById(payload.userId);
    if (!users.length) return res.status(401).json({ error: "User not found" });
    const u = users[0];
    req.user = { userId: u.user_id || u.userId || payload.userId, profileCompleted: !!u.profile_completed, email: u.email };
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { requireAuth };
