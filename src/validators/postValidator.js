// src/validators/postValidator.js

const { body, validationResult } = require("express-validator");
const { sendError } = require("../utils/response");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendError(res, "Validation failed", 400, errors.array());
  }
  next();
};

const createPostRules = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 3, max: 120 }).withMessage("Title must be 3–120 characters"),

  body("content")
    .trim()
    .notEmpty().withMessage("Content is required")
    .isLength({ min: 10 }).withMessage("Content must be at least 10 characters"),

  body("tags")
    .optional()
    .isArray().withMessage("Tags must be an array")
    .custom((tags) => tags.every((t) => typeof t === "string"))
    .withMessage("Each tag must be a string"),

  validate,
];

const updatePostRules = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3, max: 120 }).withMessage("Title must be 3–120 characters"),

  body("content")
    .optional()
    .trim()
    .isLength({ min: 10 }).withMessage("Content must be at least 10 characters"),

  body("tags")
    .optional()
    .isArray().withMessage("Tags must be an array"),

  validate,
];

module.exports = { createPostRules, updatePostRules };
