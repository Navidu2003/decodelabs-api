// src/server.js
// Entry point — only responsible for starting the server.
// All app logic lives in app.js (this keeps things testable).

const app = require("./app");
const config = require("../config");

const server = app.listen(config.server.port, () => {
  console.log(`
╔══════════════════════════════════════════════╗
║        DecodeLabs Backend API v1.0.0         ║
╠══════════════════════════════════════════════╣
║  Status  : Running ✓                         ║
║  Port    : ${String(config.server.port).padEnd(35)}║
║  Mode    : ${String(config.server.env).padEnd(35)}║
║  Base URL: http://localhost:${String(config.server.port).padEnd(17)}║
╚══════════════════════════════════════════════╝
  `);
});

// Graceful shutdown — important for production (Docker, Railway, etc.)
const shutdown = (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT",  () => shutdown("SIGINT"));

// Unhandled rejection safety net
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);
  server.close(() => process.exit(1));
});
