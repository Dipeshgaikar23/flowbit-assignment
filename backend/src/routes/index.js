import express from 'express';
import analyticsRoutes from './analytics.routes.js';
import chatRoutes from './chat.routes.js';

const router = express.Router();

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Mount routes
router.use('/', analyticsRoutes);
router.use('/', chatRoutes);

export default router;