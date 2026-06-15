// config/index.js
// Centralizes all environment-based configuration

require("dotenv").config();

const config = {
  server: {
    port: parseInt(process.env.PORT, 10) || 5000,
    env: process.env.NODE_ENV || "development",
  },
  jwt: {
    secret: process.env.JWT_SECRET || "fallback_secret_not_for_production",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  cors: {
    allowedOrigins: process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
      : ["http://localhost:3000", "http://localhost:5173"],
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,                  // max requests per window
  },
};

// Validate critical config at startup
if (config.server.env === "production" && !process.env.JWT_SECRET) {
  console.error("FATAL: JWT_SECRET must be set in production!");
  process.exit(1);
}

module.exports = config;
