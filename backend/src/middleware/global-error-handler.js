import ApiError from '../utils/api-error.js';

export const globalErrorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let error = err;

  // Handle common MongoDB/Mongoose errors.
  if (!(error instanceof ApiError)) {
    let statusCode = error?.statusCode || 500;
    let message = error?.message || 'Something went wrong';

    // Duplicate key (e.g. unique email/username)
    if (error?.code === 11000) {
      statusCode = 409;
      const duplicateField = Object.keys(error.keyValue || error.keyPattern || {})[0];
      message = duplicateField
        ? `A record with this ${duplicateField} already exists`
        : 'Duplicate value found';
    }

    // Invalid MongoDB ObjectId or cast error
    if (error?.name === 'CastError') {
      statusCode = 400;
      message = `Invalid ${error.path}: ${error.value}`;
    }

    // Mongoose schema validation
    if (error?.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
    }

    error = new ApiError(statusCode, message);
  }

  const statusCode = error.statusCode || 500;

  if (process.env.NODE_ENV !== 'test') {
    console.error(`[${req.method}] ${req.originalUrl}`, error.message);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: error.message,
    errors: error.errors || [],
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

export default globalErrorHandler;
