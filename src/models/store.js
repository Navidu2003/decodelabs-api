// src/models/store.js
// In-memory data store — swap this out for MongoDB/PostgreSQL in production.
// All collections are plain arrays; IDs use UUID v4.

const store = {
  users: [],    // { id, name, email, password (hashed), role, createdAt }
  posts: [],    // { id, title, content, authorId, tags, createdAt, updatedAt }
};

module.exports = store;
