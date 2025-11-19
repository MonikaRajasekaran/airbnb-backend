import User from '../models/User.js';

const userService = {
  getAllUsers: () => {
    return new Promise(async (resolve, reject) => {
      try {
        const users = await User.find().select('-password');
        resolve(users);
      } catch (error) {
        reject(new Error(`Failed to fetch users: ${error.message}`));
      }
    });
  },

  getUserById: (userId) => {
    return new Promise(async (resolve, reject) => {
      try {
        const user = await User.findOne({ userId }).select('-password');
        resolve(user);
      } catch (error) {
        reject(new Error(`Failed to fetch user: ${error.message}`));
      }
    });
  },

  createUser: (userData) => {
    return new Promise(async (resolve, reject) => {
      try {
        const user = new User(userData);
        const savedUser = await user.save();
        resolve(savedUser);
      } catch (error) {
        reject(new Error(`Failed to create user: ${error.message}`));
      }
    });
  },

  updateUser: (userId, updateData) => {
    return new Promise(async (resolve, reject) => {
      try {
        const updatedUser = await User.findOneAndUpdate(
          { userId },
          updateData,
          { new: true, runValidators: true }
        ).select('-password');
        resolve(updatedUser);
      } catch (error) {
        reject(new Error(`Failed to update user: ${error.message}`));
      }
    });
  },

  deleteUser: (userId) => {
    return new Promise(async (resolve, reject) => {
      try {
        const deletedUser = await User.findOneAndDelete({ userId });
        resolve(deletedUser);
      } catch (error) {
        reject(new Error(`Failed to delete user: ${error.message}`));
      }
    });
  }
};

export default userService;