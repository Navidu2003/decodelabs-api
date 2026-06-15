// src/utils/jwt.js
// Wraps jsonwebtoken so the rest of the app never imports it directly.

const jwt = require("jsonwebtoken");
const config = require("../../config");

/**
 * Sign a JWT for a given user payload
 * @param {{ id: string, email: string, role: string }} payload
 * @returns {string} signed token
 */
const signToken = (payload) => {
  return jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
};

/**
 * Verify and decode a JWT
 * @param {string} token
 * @returns decoded payload or throws
 */
const verifyToken = (token) => {
  return jwt.verify(token, config.jwt.secret);
};

module.exports = { signToken, verifyToken };
