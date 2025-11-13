import * as analyticsService from '../services/analytics.service.js';
import * as invoiceService from '../services/invoice.service.js';
import logger from '../utils/logger.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getStats = async (req, res) => {
  try {
    const stats = await analyticsService.getDashboardStats();
    return successResponse(res, stats);
  } catch (error) {
    logger.error(`Error in getStats controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch statistics', 500);
  }
};

export const getInvoiceTrends = async (req, res) => {
  try {
    const trends = await analyticsService.getInvoiceTrends();
    return successResponse(res, trends);
  } catch (error) {
    logger.error(`Error in getInvoiceTrends controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch invoice trends', 500);
  }
};

export const getTopVendors = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const vendors = await analyticsService.getTopVendors(limit);
    return successResponse(res, vendors);
  } catch (error) {
    logger.error(`Error in getTopVendors controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch top vendors', 500);
  }
};

export const getCategorySpend = async (req, res) => {
  try {
    const categorySpend = await analyticsService.getCategorySpend();
    return successResponse(res, categorySpend);
  } catch (error) {
    logger.error(`Error in getCategorySpend controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch category spend', 500);
  }
};

export const getCashOutflow = async (req, res) => {
  try {
    const outflow = await analyticsService.getCashOutflow();
    return successResponse(res, outflow);
  } catch (error) {
    logger.error(`Error in getCashOutflow controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch cash outflow', 500);
  }
};

export const getInvoices = async (req, res) => {
  try {
    const { search, page, limit } = req.query;
    const result = await invoiceService.getInvoices({ search, page, limit });
    return successResponse(res, result);
  } catch (error) {
    logger.error(`Error in getInvoices controller: ${error.message}`);
    return errorResponse(res, 'Failed to fetch invoices', 500);
  }
};

export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await invoiceService.getInvoiceById(req.params.id);
    return successResponse(res, invoice);
  } catch (error) {
    logger.error(`Error in getInvoiceById controller: ${error.message}`);
    return errorResponse(res, 'Invoice not found', 404);
  }
};