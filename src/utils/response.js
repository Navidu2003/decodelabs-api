// src/utils/response.js
// Standardized response helpers — every endpoint uses these.
// Ensures the frontend always receives a predictable JSON shape.

/**
 * Send a success response
 * @param {Response} res  - Express response object
 * @param {any}      data - Payload to send
 * @param {string}   message
 * @param {number}   statusCode
 */
const sendSuccess = (res, data = null, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Send an error response
 * @param {Response} res
 * @param {string}   message
 * @param {number}   statusCode
 * @param {any}      errors - Validation errors or extra detail
 */
const sendError = (res, message = "Something went wrong", statusCode = 500, errors = null) => {
  const payload = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
  };
  if (errors) payload.errors = errors;
  return res.status(statusCode).json(payload);
};

module.exports = { sendSuccess, sendError };
