import express from 'express';
const router = express.Router();
import userController from '../controllers/userController.js';
import { authenticate } from '../middlewares/authMiddlewares.js';

// User routes
router.get('/',authenticate(), userController.getAllUsers);
router.post('/', userController.createUser);
router.get('/:userId', userController.getUser);
router.put('/:userId', userController.updateUser);
router.delete('/:userId', userController.deleteUser);

export default router;
