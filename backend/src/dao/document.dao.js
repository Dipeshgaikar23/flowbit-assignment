import Document from '../models/Document.model.js';
import logger from '../utils/logger.js';

export const createDocument = async (documentData) => {
  try {
    return await Document.create(documentData);
  } catch (error) {
    logger.error(`Error creating document: ${error.message}`);
    throw error;
  }
};

export const findDocumentById = async (id) => {
  try {
    return await Document.findById(id);
  } catch (error) {
    logger.error(`Error finding document by ID: ${error.message}`);
    throw error;
  }
};

export const findAllDocuments = async (filters = {}, options = {}) => {
  try {
    const { page = 1, limit = 50, sort = { createdAt: -1 } } = options;
    const skip = (page - 1) * limit;

    const [documents, total] = await Promise.all([
      Document.find(filters).sort(sort).skip(skip).limit(limit),
      Document.countDocuments(filters),
    ]);

    return {
      documents,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error(`Error finding documents: ${error.message}`);
    throw error;
  }
};

export const findDocumentsByStatus = async (status) => {
  try {
    return await Document.find({ status });
  } catch (error) {
    logger.error(`Error finding documents by status: ${error.message}`);
    throw error;
  }
};

export const searchDocuments = async (searchTerm, options = {}) => {
  try {
    const query = {
      status: 'processed',
      $or: [
        {
          'extractedData.llmData.invoice.value.invoiceId.value': {
            $regex: searchTerm,
            $options: 'i',
          },
        },
        {
          'extractedData.llmData.vendor.value.vendorName.value': {
            $regex: searchTerm,
            $options: 'i',
          },
        },
      ],
    };

    return await findAllDocuments(query, options);
  } catch (error) {
    logger.error(`Error searching documents: ${error.message}`);
    throw error;
  }
};

export const countDocuments = async (filters = {}) => {
  try {
    return await Document.countDocuments(filters);
  } catch (error) {
    logger.error(`Error counting documents: ${error.message}`);
    throw error;
  }
};

export const deleteAllDocuments = async () => {
  try {
    return await Document.deleteMany({});
  } catch (error) {
    logger.error(`Error deleting all documents: ${error.message}`);
    throw error;
  }
};