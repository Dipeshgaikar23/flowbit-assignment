import User from '../models/User.model.js';
import logger from '../utils/logger.js';

export const findUserById = async (id) => {
  try {
    return await User.findById(id);
  } catch (error) {
    logger.error(`Error finding user by ID: ${error.message}`);
    throw error;
  }
};

export const findUserByEmail = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (error) {
    logger.error(`Error finding user by email: ${error.message}`);
    throw error;
  }
};

export const findOrCreateUser = async (id, data) => {
  try {
    let user = await User.findById(id);
    if (!user) {
      user = await User.create({ _id: id, ...data });
    }
    return user;
  } catch (error) {
    logger.error(`Error finding/creating user: ${error.message}`);
    throw error;
  }
};