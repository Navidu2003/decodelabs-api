// src/routes/userRoutes.js

const express = require("express");
const router = express.Router();
const { getAllUsers, getUserById, deleteUser } = require("../controllers/userController");
const { authenticate, authorize } = require("../middleware/auth");

/**
 * @route  GET /api/users
 * @desc   List all users (passwords hidden)
 * @access Public
 */
router.get("/", getAllUsers);

/**
 * @route  GET /api/users/:id
 * @desc   Get a specific user profile
 * @access Public
 */
router.get("/:id", getUserById);

/**
 * @route  DELETE /api/users/:id
 * @desc   Remove a user (admin only)
 * @access Private/Admin
 */
router.delete("/:id", authenticate, authorize("admin"), deleteUser);

module.exports = router;
