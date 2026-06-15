// src/middleware/errorHandler.js
// Catches ALL unhandled errors thrown inside route handlers.
// Express recognizes this as an error handler because it has 4 params.

const { sendError } = require("../utils/response");
const config = require("../../config");

const errorHandler = (err, req, res, next) => {
  // Log the full error in development
  if (config.server.env === "development") {
    console.error("─── Error Handler ─────────────────────────────");
    console.error(`${req.method} ${req.originalUrl}`);
    console.error(err.stack);
    console.error("────────────────────────────────────────────────");
  }

  // Handle known error types
  if (err.name === "JsonWebTokenError")
    return sendError(res, "Invalid token", 401);
  if (err.name === "TokenExpiredError")
    return sendError(res, "Token expired — please log in again", 401);
  if (err.name === "ValidationError")
    return sendError(res, err.message, 400);

  // Generic fallback — never expose stack in production
  const message =
    config.server.env === "production"
      ? "Internal Server Error"
      : err.message || "Internal Server Error";

  return sendError(res, message, err.statusCode || 500);
};

module.exports = errorHandler;
