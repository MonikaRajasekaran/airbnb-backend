// controllers/categoryController.js
import categoryService from '../services/categoryService.js';

export default {
  getAllCategories: async (req, res, next) => {
    try {
      const categories = await categoryService.getAllCategories();
      res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
      });
    } catch (err) {
      next(err);
    }
  },

  getCategory: async (req, res, next) => {
    try {
      // ✅ Use getCategoryById method
      const category = await categoryService.getCategoryById(req.params.categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      res.status(200).json({
        success: true,
        data: category
      });
    } catch (err) {
      next(err);
    }
  },

  createCategory: async (req, res, next) => {
    try {
      const category = await categoryService.createCategory(req.body);
      res.status(201).json({
        success: true,
        data: category
      });
    } catch (err) {
      next(err);
    }
  },

  updateCategory: async (req, res, next) => {
    try {
      // ✅ Use updateCategory method
      const category = await categoryService.updateCategory(req.params.categoryId, req.body);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      res.status(200).json({
        success: true,
        data: category
      });
    } catch (err) {
      next(err);
    }
  },

  deleteCategory: async (req, res, next) => {
    try {
      // ✅ Use deleteCategory method
      const category = await categoryService.deleteCategory(req.params.categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
      res.status(200).json({
        success: true,
        data: {}
      });
    } catch (err) {
      next(err);
    }
  }
};