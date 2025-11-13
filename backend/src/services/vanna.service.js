import { VANNA_API_URL } from '../config/constants.js';
import logger from '../utils/logger.js';

export const queryVannaAI = async (question) => {
  try {
    const response = await fetch(`${VANNA_API_URL}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error('Vanna AI request failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    logger.error(`Error querying Vanna AI: ${error.message}`);
    throw error;
  }
};