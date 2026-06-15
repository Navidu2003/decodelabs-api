// src/controllers/postController.js
// Full CRUD for Posts resource.
// Demonstrates proper RESTful design and ownership checks.

const { v4: uuidv4 } = require("uuid");
const store = require("../models/store");
const { sendSuccess, sendError } = require("../utils/response");

/**
 * GET /api/posts
 * Query params: ?page=1&limit=10&tag=nodejs
 */
const getAllPosts = (req, res) => {
  let { page = 1, limit = 10, tag } = req.query;
  page = parseInt(page, 10);
  limit = Math.min(parseInt(limit, 10), 50); // cap at 50

  let posts = [...store.posts];

  // Filter by tag if provided
  if (tag) {
    posts = posts.filter((p) => p.tags?.includes(tag));
  }

  // Sort newest first
  posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Paginate
  const total = posts.length;
  const totalPages = Math.ceil(total / limit);
  const data = posts.slice((page - 1) * limit, page * limit);

  return sendSuccess(res, {
    posts: data,
    pagination: { page, limit, total, totalPages },
  });
};

/**
 * GET /api/posts/:id
 */
const getPostById = (req, res) => {
  const post = store.posts.find((p) => p.id === req.params.id);
  if (!post) return sendError(res, "Post not found", 404);
  return sendSuccess(res, { post });
};

/**
 * POST /api/posts  (protected)
 * Body: { title, content, tags? }
 */
const createPost = (req, res) => {
  const { title, content, tags = [] } = req.body;

  const post = {
    id: uuidv4(),
    title,
    content,
    tags,
    authorId: req.user.id,
    authorName: store.users.find((u) => u.id === req.user.id)?.name || "Unknown",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.posts.push(post);
  return sendSuccess(res, { post }, "Post created successfully", 201);
};

/**
 * PUT /api/posts/:id  (protected — owner only)
 * Body: { title?, content?, tags? }
 */
const updatePost = (req, res) => {
  const index = store.posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) return sendError(res, "Post not found", 404);

  const post = store.posts[index];

  // Ownership check — admins can edit any post
  if (post.authorId !== req.user.id && req.user.role !== "admin") {
    return sendError(res, "You are not authorized to edit this post", 403);
  }

  const { title, content, tags } = req.body;

  store.posts[index] = {
    ...post,
    title: title ?? post.title,
    content: content ?? post.content,
    tags: tags ?? post.tags,
    updatedAt: new Date().toISOString(),
  };

  return sendSuccess(res, { post: store.posts[index] }, "Post updated successfully");
};

/**
 * DELETE /api/posts/:id  (protected — owner or admin)
 */
const deletePost = (req, res) => {
  const index = store.posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) return sendError(res, "Post not found", 404);

  const post = store.posts[index];

  if (post.authorId !== req.user.id && req.user.role !== "admin") {
    return sendError(res, "You are not authorized to delete this post", 403);
  }

  store.posts.splice(index, 1);
  return res.status(204).send(); // 204 No Content — standard for DELETE
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
