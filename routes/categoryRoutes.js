// routes/categoryRoutes.js
import express from 'express';
const router = express.Router();
import categoryController from '../controllers/categoryController.js';
import { authenticate } from '../middlewares/authMiddlewares.js';

// Category routes
router.get('/', categoryController.getAllCategories);
router.post('/',  categoryController.createCategory); // ✅ Add auth
router.get('/:categoryId', categoryController.getCategory);
router.put('/:categoryId', authenticate(), categoryController.updateCategory);
router.delete('/:categoryId', authenticate(), categoryController.deleteCategory);

export default router;