// models/Category.js
import mongoose from 'mongoose';
import shortid from "shortid";

const categorySchema = new mongoose.Schema({
    categoryId: {
        type: String,
        default: shortid.generate,
        required: true,
        unique: true
    },
    categoryName: {
        type: String,
        required: [true, 'Please add a category name'],
        trim: true,
        maxlength: [50, 'Category name cannot exceed 50 characters']
    },
    imageUrl: {
        type: String,
        required: [true, 'Please add an image URL'],
        match: [
            /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i,
            'Please add a valid image URL'
        ]
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field on save
categorySchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Update the updatedAt field on update
categorySchema.pre(['findOneAndUpdate', 'updateOne', 'updateMany'], function(next) {
    this.set({ updatedAt: Date.now() });
    next();
});

export default mongoose.model('Category', categorySchema);
