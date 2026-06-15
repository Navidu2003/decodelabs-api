// src/routes/postRoutes.js

const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const { createPostRules, updatePostRules } = require("../validators/postValidator");
const { authenticate } = require("../middleware/auth");

/**
 * @route  GET /api/posts
 * @desc   Get all posts (paginated, filterable by tag)
 * @access Public
 */
router.get("/", getAllPosts);

/**
 * @route  GET /api/posts/:id
 * @desc   Get a single post
 * @access Public
 */
router.get("/:id", getPostById);

/**
 * @route  POST /api/posts
 * @desc   Create a new post
 * @access Private
 */
router.post("/", authenticate, createPostRules, createPost);

/**
 * @route  PUT /api/posts/:id
 * @desc   Update a post (owner or admin)
 * @access Private
 */
router.put("/:id", authenticate, updatePostRules, updatePost);

/**
 * @route  DELETE /api/posts/:id
 * @desc   Delete a post (owner or admin)
 * @access Private
 */
router.delete("/:id", authenticate, deletePost);

module.exports = router;
