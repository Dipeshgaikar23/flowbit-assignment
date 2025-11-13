import dotenv from 'dotenv';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

const convertExtendedJson = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(convertExtendedJson);
  
  if (obj.$numberLong) return parseInt(obj.$numberLong, 10);
  if (obj.$numberInt) return parseInt(obj.$numberInt, 10);
  if (obj.$numberDouble) return parseFloat(obj.$numberDouble);
  if (obj.$date) return new Date(obj.$date);
  if (obj.$oid) return new mongoose.Types.ObjectId(obj.$oid);
  
  const converted = {};
  for (const key in obj) {
    converted[key] = convertExtendedJson(obj[key]);
  }
  return converted;
};

const jsonPath = path.join(__dirname, '../../../data/Analytics_Test_Data.json');
const rawData = fs.readFileSync(jsonPath, 'utf-8');
const documents = JSON.parse(rawData);

console.log('Original first document:');
console.log(JSON.stringify(documents[0], null, 2));

console.log('\n\nConverted first document:');
console.log(JSON.stringify(convertExtendedJson(documents[0]), null, 2));