import Organization from '../models/Organization.model.js';
import logger from '../utils/logger.js';

export const findOrganizationById = async (id) => {
  try {
    return await Organization.findById(id);
  } catch (error) {
    logger.error(`Error finding organization by ID: ${error.message}`);
    throw error;
  }
};

export const findOrCreateOrganization = async (id, data) => {
  try {
    let org = await Organization.findById(id);
    if (!org) {
      org = await Organization.create({ _id: id, ...data });
    }
    return org;
  } catch (error) {
    logger.error(`Error finding/creating organization: ${error.message}`);
    throw error;
  }
};

export const findAllOrganizations = async () => {
  try {
    return await Organization.find({ isActive: true });
  } catch (error) {
    logger.error(`Error finding all organizations: ${error.message}`);
    throw error;
  }
};