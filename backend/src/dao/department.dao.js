import Department from '../models/Department.model.js';
import logger from '../utils/logger.js';

export const findDepartmentById = async (id) => {
  try {
    return await Department.findById(id);
  } catch (error) {
    logger.error(`Error finding department by ID: ${error.message}`);
    throw error;
  }
};

export const findOrCreateDepartment = async (id, data) => {
  try {
    let dept = await Department.findById(id);
    if (!dept) {
      dept = await Department.create({ _id: id, ...data });
    }
    return dept;
  } catch (error) {
    logger.error(`Error finding/creating department: ${error.message}`);
    throw error;
  }
};

export const findDepartmentsByOrganization = async (organizationId) => {
  try {
    return await Department.find({ organizationId, isActive: true });
  } catch (error) {
    logger.error(`Error finding departments by org: ${error.message}`);
    throw error;
  }
};