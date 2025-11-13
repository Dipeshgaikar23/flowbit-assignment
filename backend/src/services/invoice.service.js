import { findAllDocuments, searchDocuments, findDocumentById } from '../dao/document.dao.js';
import logger from '../utils/logger.js';

export const getInvoices = async ({ search = '', page = 1, limit = 50 } = {}) => {
  try {
    let result;

    if (search) {
      result = await searchDocuments(search, { page, limit });
    } else {
      result = await findAllDocuments({ status: 'processed' }, { page, limit });
    }

    const invoices = result.documents.map((doc) => ({
      id: doc._id,
      invoiceNumber:
        doc.extractedData?.llmData?.invoice?.value?.invoiceId?.value || 'N/A',
      vendor: {
        name:
          doc.extractedData?.llmData?.vendor?.value?.vendorName?.value || 'Unknown',
      },
      customer: {
        name:
          doc.extractedData?.llmData?.customer?.value?.customerName?.value || 'Unknown',
      },
      issueDate:
        doc.extractedData?.llmData?.invoice?.value?.invoiceDate?.value || doc.createdAt,
      dueDate: doc.extractedData?.llmData?.payment?.value?.dueDate?.value || '',
      totalAmount: Math.abs(
        doc.extractedData?.llmData?.summary?.value?.invoiceTotal?.value || 0
      ),
      status: doc.validatedData?.status || 'pending',
    }));

    return {
      invoices,
      pagination: result.pagination,
    };
  } catch (error) {
    logger.error(`Error getting invoices: ${error.message}`);
    throw error;
  }
};

export const getInvoiceById = async (id) => {
  try {
    const doc = await findDocumentById(id);
    if (!doc) {
      throw new Error('Invoice not found');
    }

    return {
      id: doc._id,
      invoiceNumber:
        doc.extractedData?.llmData?.invoice?.value?.invoiceId?.value || 'N/A',
      vendor: doc.extractedData?.llmData?.vendor?.value || {},
      customer: doc.extractedData?.llmData?.customer?.value || {},
      summary: doc.extractedData?.llmData?.summary?.value || {},
      lineItems: doc.extractedData?.llmData?.lineItems?.value?.items?.value || [],
      payment: doc.extractedData?.llmData?.payment?.value || {},
    };
  } catch (error) {
    logger.error(`Error getting invoice by ID: ${error.message}`);
    throw error;
  }
};