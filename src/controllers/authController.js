// src/controllers/authController.js
// Handles user registration and login.
// Passwords are hashed with bcrypt — NEVER stored in plaintext.

const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const store = require("../models/store");
const { signToken } = require("../utils/jwt");
const { sendSuccess, sendError } = require("../utils/response");

/**
 * POST /api/auth/register
 * Body: { name, email, password }
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check for duplicate email
    const existing = store.users.find((u) => u.email === email);
    if (existing) {
      return sendError(res, "An account with this email already exists", 409);
    }

    // 2. Hash the password (salt rounds = 12 for production strength)
    const hashedPassword = await bcrypt.hash(password, 12);

    // 3. Create user record
    const user = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      role: "user",           // default role
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);

    // 4. Sign a JWT
    const token = signToken({ id: user.id, email: user.email, role: user.role });

    // 5. Respond — never send the password back
    return sendSuccess(
      res,
      {
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      },
      "Account created successfully",
      201
    );
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Find user
    const user = store.users.find((u) => u.email === email);

    // 2. Constant-time comparison (avoids timing attacks)
    const passwordMatch = user ? await bcrypt.compare(password, user.password) : false;

    if (!user || !passwordMatch) {
      // Use the same message for both cases — don't reveal whether the email exists
      return sendError(res, "Invalid email or password", 401);
    }

    // 3. Sign token
    const token = signToken({ id: user.id, email: user.email, role: user.role });

    return sendSuccess(
      res,
      {
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      },
      "Login successful"
    );
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me  (protected)
 * Returns the currently authenticated user's profile
 */
const getMe = (req, res) => {
  const user = store.users.find((u) => u.id === req.user.id);
  if (!user) return sendError(res, "User not found", 404);

  return sendSuccess(res, {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  });
};

module.exports = { register, login, getMe };
