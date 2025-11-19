// routes/authRoutes.js
import express from 'express';
import { authenticate } from '../middlewares/authMiddlewares.js';
import {
  register,
  login,
  logout
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/logout', authenticate(), logout); // ✅ Use authenticate() instead of protect

export default router;