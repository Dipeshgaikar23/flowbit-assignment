import logger from '../utils/logger.js';

export const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    const statusColor = statusCode >= 500 ? 'red' : statusCode >= 400 ? 'yellow' : 'green';

    logger.info(
      `${req.method} ${req.originalUrl} - ${statusCode} - ${duration}ms`
    );
  });

  next();
};