import dotenv from 'dotenv';
import express from 'express';
import connectDB from './src/config/db.js';
import routes from './src/routes/index.js';
import { errorHandler, notFoundHandler } from './src/middlewares/errorHandler.js';
import { requestLogger } from './src/middlewares/logger.js';
import { corsMiddleware } from './src/middlewares/cors.js';
import logger from './src/utils/logger.js';
import { PORT, NODE_ENV } from './src/config/constants.js';

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
app.use('/api', routes);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Flowbit Analytics API',
    version: '1.0.0',
    environment: NODE_ENV,
    endpoints: {
      health: '/api/health',
      stats: '/api/stats',
      trends: '/api/invoice-trends',
      vendors: '/api/vendors/top10',
      categories: '/api/category-spend',
      outflow: '/api/cash-outflow',
      invoices: '/api/invoices',
      chat: '/api/chat-with-data',
    },
  });
});

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.success(`🚀 Server running on http://localhost:${PORT}`);
  logger.info(`📝 Environment: ${NODE_ENV}`);
  logger.info(`📊 API Documentation: http://localhost:${PORT}`);
});

export default app;