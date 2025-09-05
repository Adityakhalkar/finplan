// src/utils/cookies.util.js
const { COOKIE_SECURE, COOKIE_SAMESITE } = require("../config");

function setRefreshCookie(res, token, maxAgeMs) {
  res.cookie("refresh_token", token, {
    httpOnly: true,
    secure: COOKIE_SECURE,
    sameSite: COOKIE_SAMESITE,
    maxAge: maxAgeMs,
    path: "/"
  });
}

function clearRefreshCookie(res) {
  res.clearCookie("refresh_token", { path: "/" });
}

module.exports = { setRefreshCookie, clearRefreshCookie };
