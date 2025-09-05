// src/server.js
require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

const { PORT, COOKIE_SAMESITE } = require("./config");
const authRoutes = require("./views/auth.routes");
const profileRoutes = require("./views/profile.routes");
const meRoutes = require("./views/me.routes");
const { requireAuth } = require("./middlewares/auth.middleware");
const { errorHandler } = require("./middlewares/error.middleware");

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use((req,res,next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

/* AUTH */
app.use("/auth", authRoutes);

/* Protected profile & me */
app.use("/api/profile", requireAuth, profileRoutes);
app.use("/api/me", requireAuth, meRoutes);

/* error handler (last) */
app.use(errorHandler);

const port = PORT || 5000;
app.listen(port, () => console.log(`Server started on ${port}`));
