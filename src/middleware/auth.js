// src/middleware/auth.js
// Protects routes by verifying the Bearer token in the Authorization header.
// Usage: router.get("/protected", authenticate, handler)

const { verifyToken } = require("../utils/jwt");
const { sendError } = require("../utils/response");
const store = require("../models/store");

/**
 * Middleware: verify JWT and attach user to req.user
 */
const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendError(res, "Authorization header missing or malformed", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);

    // Check user still exists in store (swap with DB query in production)
    const user = store.users.find((u) => u.id === decoded.id);
    if (!user) return sendError(res, "User no longer exists", 401);

    req.user = { id: user.id, email: user.email, role: user.role };
    next();
  } catch (err) {
    next(err); // passes to errorHandler
  }
};

/**
 * Middleware: role-based access control
 * Usage: authorize("admin")  or  authorize("admin", "moderator")
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return sendError(
        res,
        `Access denied. Required role: ${roles.join(" or ")}`,
        403
      );
    }
    next();
  };
};

module.exports = { authenticate, authorize };
