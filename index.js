import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import cors from 'cors';

// Connect to database
connectDB();

// Route files
import auth from './routes/authRoutes.js';
import properties from './routes/propertyRoutes.js';
import bookings from './routes/bookingRoutes.js';
import reviews from './routes/reviewRoutes.js';
import task from './routes/taskRoutes.js';
import employee from './routes/employeeRoutes.js';
import branch from './routes/branchRoutes.js';
import users from './routes/userRoutes.js';

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true
}))

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('ERROR:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server error'
  });
});

// Mount routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/properties', properties);
app.use('/api/v1/bookings', bookings);
app.use('/api/v1/reviews', reviews);
app.use('/api/v1/users', users);
app.use('/api/v1/task',task);
app.use('/api/v1/employee',employee);
app.use('/api/v1/branch',branch);

const PORT = process.env.PORT || 5000;

const server = app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});