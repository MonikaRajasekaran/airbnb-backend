// services/categoryService.js
import Category from '../models/Category.js';

const categoryService = {
  getAllCategories: () => {
    return new Promise(async (resolve, reject) => {
      try {
        const categories = await Category.find().sort({ createdAt: -1 });
        resolve(categories);
      } catch (error) {
        reject(new Error(`Failed to fetch categories: ${error.message}`));
      }
    });
  },

  getCategoryById: (categoryId) => {
    return new Promise(async (resolve, reject) => {
      try {
        // ✅ Use _id instead of categoryId (unless you have a custom categoryId field)
        const category = await Category.findById(categoryId);
        resolve(category);
      } catch (error) {
        reject(new Error(`Failed to fetch category: ${error.message}`));
      }
    });
  },

  createCategory: (categoryData) => {
    return new Promise(async (resolve, reject) => {
      try {
        const category = new Category(categoryData);
        const savedCategory = await category.save();
        resolve(savedCategory);
      } catch (error) {
        reject(new Error(`Failed to create category: ${error.message}`));
      }
    });
  },

  updateCategory: (categoryId, updateData) => {
    return new Promise(async (resolve, reject) => {
      try {
        // ✅ Use _id instead of categoryId
        const updatedCategory = await Category.findByIdAndUpdate(
          categoryId,
          updateData,
          { new: true, runValidators: true }
        );
        resolve(updatedCategory);
      } catch (error) {
        reject(new Error(`Failed to update category: ${error.message}`));
      }
    });
  },

  deleteCategory: (categoryId) => {
    return new Promise(async (resolve, reject) => {
      try {
        // ✅ Use _id instead of categoryId
        const deletedCategory = await Category.findByIdAndDelete(categoryId);
        resolve(deletedCategory);
      } catch (error) {
        reject(new Error(`Failed to delete category: ${error.message}`));
      }
    });
  }
};

export default categoryService;