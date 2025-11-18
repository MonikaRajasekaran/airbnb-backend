// route/authRoutes.js

import express from 'express';
import { protect } from '../middlewares/authMiddlewares.js';
import {
  register,
  login,
  getMe,
  logout
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/logout', protect, logout);

export default router;