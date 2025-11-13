import { findDocumentsByStatus } from '../dao/document.dao.js';
import { STATUS, YEAR_START } from '../config/constants.js';
import logger from '../utils/logger.js';

export const getDashboardStats = async () => {
  try {
    const documents = await findDocumentsByStatus(STATUS.PROCESSED);

    let totalSpend = 0;
    let totalInvoices = documents.length;

    documents.forEach((doc) => {
      const invoiceTotal = Math.abs(
        doc.extractedData?.llmData?.summary?.value?.invoiceTotal?.value || 0
      );
      const invoiceDate = new Date(
        doc.extractedData?.llmData?.invoice?.value?.invoiceDate?.value || doc.createdAt
      );

      if (invoiceDate >= YEAR_START) {
        totalSpend += invoiceTotal;
      }
    });

    const avgInvoiceValue = totalInvoices > 0 ? totalSpend / totalInvoices : 0;

    return {
      totalSpend,
      totalInvoices,
      documentsUploaded: totalInvoices,
      avgInvoiceValue,
    };
  } catch (error) {
    logger.error(`Error getting dashboard stats: ${error.message}`);
    throw error;
  }
};

export const getInvoiceTrends = async () => {
  try {
    const documents = await findDocumentsByStatus(STATUS.PROCESSED);

    const monthlyData = {};

    documents.forEach((doc) => {
      const invoiceDate = new Date(
        doc.extractedData?.llmData?.invoice?.value?.invoiceDate?.value || doc.createdAt
      );
      const invoiceTotal = Math.abs(
        doc.extractedData?.llmData?.summary?.value?.invoiceTotal?.value || 0
      );

      const monthKey = invoiceDate.toLocaleString('default', {
        month: 'short',
        year: 'numeric',
      });

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { count: 0, totalValue: 0 };
      }

      monthlyData[monthKey].count += 1;
      monthlyData[monthKey].totalValue += invoiceTotal;
    });

    return Object.entries(monthlyData).map(([month, data]) => ({
      month,
      count: data.count,
      value: data.totalValue,
    }));
  } catch (error) {
    logger.error(`Error getting invoice trends: ${error.message}`);
    throw error;
  }
};

export const getTopVendors = async (limit = 10) => {
  try {
    const documents = await findDocumentsByStatus(STATUS.PROCESSED);

    const vendorMap = {};

    documents.forEach((doc) => {
      const vendorName =
        doc.extractedData?.llmData?.vendor?.value?.vendorName?.value || 'Unknown';
      const invoiceTotal = Math.abs(
        doc.extractedData?.llmData?.summary?.value?.invoiceTotal?.value || 0
      );

      if (!vendorMap[vendorName]) {
        vendorMap[vendorName] = 0;
      }

      vendorMap[vendorName] += invoiceTotal;
    });

    return Object.entries(vendorMap)
      .map(([name, totalSpend]) => ({ name, totalSpend }))
      .sort((a, b) => b.totalSpend - a.totalSpend)
      .slice(0, limit);
  } catch (error) {
    logger.error(`Error getting top vendors: ${error.message}`);
    throw error;
  }
};

export const getCategorySpend = async () => {
  try {
    const documents = await findDocumentsByStatus(STATUS.PROCESSED);

    const categoryMap = {};

    documents.forEach((doc) => {
      const lineItems =
        doc.extractedData?.llmData?.lineItems?.value?.items?.value || [];

      lineItems.forEach((item) => {
        const category = item.Sachkonto?.value || 'Uncategorized';
        const totalPrice = Math.abs(item.totalPrice?.value || 0);

        if (!categoryMap[category]) {
          categoryMap[category] = 0;
        }

        categoryMap[category] += totalPrice;
      });
    });

    return Object.entries(categoryMap).map(([category, spend]) => ({
      category,
      spend,
    }));
  } catch (error) {
    logger.error(`Error getting category spend: ${error.message}`);
    throw error;
  }
};

export const getCashOutflow = async () => {
  try {
    const documents = await findDocumentsByStatus(STATUS.PROCESSED);

    const ranges = {
      '0-7 days': 0,
      '8-30 days': 0,
      '31-60 days': 0,
      '60+ days': 0,
    };

    const today = new Date();

    documents.forEach((doc) => {
      const dueDateStr = doc.extractedData?.llmData?.payment?.value?.dueDate?.value;
      const invoiceTotal = Math.abs(
        doc.extractedData?.llmData?.summary?.value?.invoiceTotal?.value || 0
      );

      if (!dueDateStr) return;

      const dueDate = new Date(dueDateStr);
      const daysUntilDue = Math.ceil(
        (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysUntilDue <= 7) {
        ranges['0-7 days'] += invoiceTotal;
      } else if (daysUntilDue <= 30) {
        ranges['8-30 days'] += invoiceTotal;
      } else if (daysUntilDue <= 60) {
        ranges['31-60 days'] += invoiceTotal;
      } else {
        ranges['60+ days'] += invoiceTotal;
      }
    });

    return Object.entries(ranges).map(([range, amount]) => ({
      month: range,
      amount,
    }));
  } catch (error) {
    logger.error(`Error getting cash outflow: ${error.message}`);
    throw error;
  }
};