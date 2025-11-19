// middlewares/authMiddlewares.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Single function that handles both auth and optional role check
export const authenticate = (roles = []) => {
  return async (req, res, next) => {
    try {
      // Token extraction
      let token;
      if (req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
      } else if (req.cookies.jwt) {
        token = req.cookies.jwt;
      }

      if (!token) {
        return res.status(401).json({
          status: 'fail',
          message: 'Access denied. No token provided.'
        });
      }

      // Verify token and get user
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(401).json({
          status: 'fail',
          message: 'User not found.'
        });
      }

      req.user = user;

      // Check roles if specified
      if (roles.length > 0) {
        const userRoles = Array.isArray(user.role) ? user.role : [user.role];
        const hasRole = roles.some(role => userRoles.includes(role));
        
        if (!hasRole) {
          return res.status(403).json({
            status: 'fail',
            message: 'Insufficient permissions.'
          });
        }
      }

      next();
    } catch (error) {
      return res.status(401).json({
        status: 'fail',
        message: 'Invalid token.'
      });
    }
  };
};