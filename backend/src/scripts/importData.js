import dotenv from 'dotenv';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Document from '../models/Document.model.js';
import logger from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

// Function to convert MongoDB Extended JSON to native types
const convertExtendedJson = (obj) => {
  // Handle null or primitive types
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Handle arrays
  if (Array.isArray(obj)) {
    return obj.map(item => convertExtendedJson(item));
  }

  // Handle MongoDB Extended JSON types
  if (obj.$numberLong) {
    return parseInt(obj.$numberLong, 10);
  }
  
  if (obj.$numberInt) {
    return parseInt(obj.$numberInt, 10);
  }
  
  if (obj.$numberDouble) {
    return parseFloat(obj.$numberDouble);
  }
  
  if (obj.$date) {
    return new Date(obj.$date);
  }

  if (obj.$oid) {
    return new mongoose.Types.ObjectId(obj.$oid);
  }

  // Recursively process nested objects
  const converted = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      converted[key] = convertExtendedJson(obj[key]);
    }
  }
  return converted;
};

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    logger.success('Connected to MongoDB');

    const jsonPath = path.join(__dirname, '../../../data/Analytics_Test_Data.json');

    if (!fs.existsSync(jsonPath)) {
      logger.error(`File not found: ${jsonPath}`);
      logger.info('Please ensure Analytics_Test_Data.json is in the /data folder');
      process.exit(1);
    }

    const rawData = fs.readFileSync(jsonPath, 'utf-8');
    const documents = JSON.parse(rawData);

    logger.info(`Found ${documents.length} documents to import`);

    await Document.deleteMany({});
    logger.success('Cleared existing data');

    let successCount = 0;
    let errorCount = 0;

    for (const doc of documents) {
      try {
        // Convert Extended JSON to native types
        const convertedDoc = convertExtendedJson(doc);
        
        // Optionally remove _id to let MongoDB generate new ones
        // Uncomment the next line if you want fresh IDs
        // delete convertedDoc._id;
        
        await Document.create(convertedDoc);
        successCount++;
        logger.success(`Imported: ${convertedDoc.name || convertedDoc.filename || 'Document'} (${successCount}/${documents.length})`);
      } catch (error) {
        errorCount++;
        logger.error(`Failed to import ${doc.name || doc.filename || 'document'}: ${error.message}`);
        
        // Optional: Log detailed validation errors
        if (error.errors) {
          Object.keys(error.errors).forEach(key => {
            logger.error(`  - ${key}: ${error.errors[key].message}`);
          });
        }
      }
    }

    logger.info('\n=================================');
    logger.success(`Import completed!`);
    logger.info(`✓ Success: ${successCount}`);
    logger.info(`✗ Failed: ${errorCount}`);
    logger.info('=================================\n');

    await mongoose.connection.close();
    logger.success('Database connection closed');
    
    process.exit(0);
  } catch (error) {
    logger.error(`Import error: ${error.message}`);
    logger.error(error.stack);
    
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
    }
    
    process.exit(1);
  }
};

importData();