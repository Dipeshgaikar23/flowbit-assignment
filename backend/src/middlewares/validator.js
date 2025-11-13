import { errorResponse } from '../utils/response.js';

export const validateQuery = (req, res, next) => {
  const { query } = req.body;

  if (!query || typeof query !== 'string') {
    return errorResponse(res, 'Query is required and must be a string', 400);
  }

  if (query.trim().length === 0) {
    return errorResponse(res, 'Query cannot be empty', 400);
  }

  if (query.length > 500) {
    return errorResponse(res, 'Query is too long (max 500 characters)', 400);
  }

  next();
};

export const validatePagination = (req, res, next) => {
  let { page, limit } = req.query;

  page = parseInt(page) || 1;
  limit = parseInt(limit) || 50;

  if (page < 1) {
    return errorResponse(res, 'Page must be greater than 0', 400);
  }

  if (limit < 1 || limit > 100) {
    return errorResponse(res, 'Limit must be between 1 and 100', 400);
  }

  req.query.page = page;
  req.query.limit = limit;

  next();
};