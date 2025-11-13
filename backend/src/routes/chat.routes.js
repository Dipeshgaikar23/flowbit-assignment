import express from 'express';
import { chatWithData } from '../controllers/chat.controller.js';
import { validateQuery } from '../middlewares/validator.js';

const router = express.Router();

router.post('/chat-with-data', validateQuery, chatWithData);

export default router;