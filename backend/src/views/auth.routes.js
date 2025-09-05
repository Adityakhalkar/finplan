// src/views/auth.routes.js
const express = require("express");
const router = express.Router();
const { signupPresenter, loginPresenter, refreshPresenter, logoutPresenter } = require("../presenters/auth.presenter");
const { signupSchema, loginSchema } = require("../utils/validators");
const { setRefreshCookie, clearRefreshCookie } = require("../utils/cookies.util");

const REFRESH_MAX_AGE_MS = 7 * 24 * 3600 * 1000;

router.post("/signup", async (req, res, next) => {
  try {
    const { error, value } = signupSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    await signupPresenter(value);
    res.status(201).json({ message: "Account created. Please sign in." });
  } catch (err) { next(err); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { accessToken, refreshToken, profileCompleted, fullName } = await loginPresenter(value);
    setRefreshCookie(res, refreshToken, REFRESH_MAX_AGE_MS);
    res.json({ accessToken, profileCompleted, fullName });
  } catch (err) { next(err); }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const cookie = req.cookies.refresh_token;
    const result = await refreshPresenter(cookie);
    // rotate cookie
    setRefreshCookie(res, result.newRefreshToken, REFRESH_MAX_AGE_MS);
    res.json({ accessToken: result.accessToken });
  } catch (err) { next(err); }
});

router.post("/logout", async (req, res, next) => {
  try {
    const cookie = req.cookies.refresh_token;
    await logoutPresenter(cookie);
    clearRefreshCookie(res);
    res.json({ message: "Logged out" });
  } catch (err) { next(err); }
});

module.exports = router;
