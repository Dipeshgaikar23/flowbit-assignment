import { queryVannaAI } from '../services/vanna.service.js';
import logger from '../utils/logger.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const chatWithData = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return errorResponse(res, 'Valid query is required', 400);
    }

    const result = await queryVannaAI(query);
    return successResponse(res, result);
  } catch (error) {
    logger.error(`Error in chatWithData controller: ${error.message}`);
    return errorResponse(res, 'Failed to process query', 500);
  }
};