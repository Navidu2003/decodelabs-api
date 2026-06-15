// src/controllers/userController.js
// User management endpoints.
// GET /api/users is public (list). Others are protected.

const store = require("../models/store");
const { sendSuccess, sendError } = require("../utils/response");

/**
 * GET /api/users
 * Returns all users (passwords stripped)
 */
const getAllUsers = (req, res) => {
  const users = store.users.map(({ id, name, email, role, createdAt }) => ({
    id, name, email, role, createdAt,
  }));
  return sendSuccess(res, { users, total: users.length });
};

/**
 * GET /api/users/:id
 */
const getUserById = (req, res) => {
  const user = store.users.find((u) => u.id === req.params.id);
  if (!user) return sendError(res, "User not found", 404);

  const { password, ...safeUser } = user;
  return sendSuccess(res, { user: safeUser });
};

/**
 * DELETE /api/users/:id  (admin only)
 */
const deleteUser = (req, res) => {
  const index = store.users.findIndex((u) => u.id === req.params.id);
  if (index === -1) return sendError(res, "User not found", 404);

  // Prevent deleting yourself
  if (store.users[index].id === req.user.id) {
    return sendError(res, "You cannot delete your own account via this endpoint", 400);
  }

  store.users.splice(index, 1);
  return res.status(204).send();
};

module.exports = { getAllUsers, getUserById, deleteUser };
