export const PORT = process.env.PORT || 5000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const MONGODB_URI = process.env.MONGODB_URI;
export const VANNA_API_URL = process.env.VANNA_API_URL || 'http://localhost:8000';

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 50,
  MAX_LIMIT: 100,
};

export const STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  PROCESSED: 'processed',
  FAILED: 'failed',
};

export const VALIDATION_STATUS = {
  VALIDATED: 'validated',
  PENDING: 'pending',
  REJECTED: 'rejected',
};

export const CURRENT_YEAR = new Date().getFullYear();
export const YEAR_START = new Date(new Date().getFullYear(), 0, 1);