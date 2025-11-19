// controllers/authController.js
import User from '../models/User.js';
import { comparePassword, createSendToken } from '../utils/authUtils.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'USER'
    });

    // Remove password from output
    user.password = undefined;

    res.status(201).json({
      success: true,
      data: user
    });
  } catch (err) {
    next(err);
  }
};
// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Please provide an email and password' 
      });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    // ✅ Convert to plain object before sending
    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    createSendToken(userWithoutPassword, 200, res);

  } catch (err) {
    next(err);
  }
};
// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
// exports.getMe = async (req, res, next) => {
//   try {
//     const user = await User.findById(req.user.id);
    
//     res.status(200).json({
//       success: true,
//       data: user
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// @desc    Log user out / clear cookie
// @route   GET /api/auth/logout
// @access  Private
export const logout = async (req, res, next) => {
  try {
    res.cookie('jwt', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true
    });

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};