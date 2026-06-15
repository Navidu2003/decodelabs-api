// src/app.js
// Express application setup — separate from server.js so it's testable.

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const config = require("../config");
const errorHandler = require("./middleware/errorHandler");
const { sendError } = require("./utils/response");

// Route modules
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// ─── Security Middleware ────────────────────────────────────────────────────
app.use(helmet());  // Sets secure HTTP headers

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, Postman, curl)
      if (!origin || config.cors.allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: Origin ${origin} not allowed`));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// ─── Rate Limiting ──────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." },
});
app.use("/api/", limiter);

// ─── Request Parsing ────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));   // Prevent huge payloads
app.use(express.urlencoded({ extended: true }));

// ─── Logging ────────────────────────────────────────────────────────────────
if (config.server.env !== "test") {
  app.use(morgan(config.server.env === "production" ? "combined" : "dev"));
}

// ─── Health Check ───────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 DecodeLabs Backend API is running",
    version: "1.0.0",
    docs: "/api",
    environment: config.server.env,
    timestamp: new Date().toISOString(),
  });
});

app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "DecodeLabs REST API v1",
    endpoints: {
      auth:  { base: "/api/auth",  routes: ["POST /register", "POST /login", "GET /me"] },
      posts: { base: "/api/posts", routes: ["GET /", "GET /:id", "POST /", "PUT /:id", "DELETE /:id"] },
      users: { base: "/api/users", routes: ["GET /", "GET /:id", "DELETE /:id (admin)"] },
    },
  });
});

// ─── API Routes ─────────────────────────────────────────────────────────────
app.use("/api/auth",  authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

// ─── 404 Handler ────────────────────────────────────────────────────────────
app.use((req, res) => {
  sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
});

// ─── Global Error Handler ───────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
