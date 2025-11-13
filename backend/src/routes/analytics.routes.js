import express from 'express';
import * as analyticsController from '../controllers/analytics.controller.js';
import { validatePagination } from '../middlewares/validator.js';

const router = express.Router();

router.get('/stats', analyticsController.getStats);
router.get('/invoice-trends', analyticsController.getInvoiceTrends);
router.get('/vendors/top10', analyticsController.getTopVendors);
router.get('/category-spend', analyticsController.getCategorySpend);
router.get('/cash-outflow', analyticsController.getCashOutflow);
router.get('/invoices', validatePagination, analyticsController.getInvoices);
router.get('/invoices/:id', analyticsController.getInvoiceById);

export default router;