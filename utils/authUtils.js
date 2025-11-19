// utils/authUtils.js
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const generateToken = (id) => {
  console.log(process.env.JWT_EXPIRES_IN,id);
  const myuser={
    userId:id.userId,
    name:id.name,
    email:id.email,
    role:id.role
  }
  return jwt.sign(myuser , process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

export const comparePassword = async (candidatePassword, userPassword) => {
  return await bcrypt.compare(candidatePassword, userPassword);
};

export const createSendToken = (user, statusCode, res) => {
  const token = generateToken(user);
  console.log(token);
  const response = {
    ...user,
    token
  };
  console.log(response);
  // Remove password from output

  res.status(statusCode).json(response);
};