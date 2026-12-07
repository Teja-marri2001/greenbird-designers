/**
 * Centralized Error Handler Middleware
 * Ensures all API errors follow the standard response contract:
 * {
 *   "success": false,
 *   "message": "...",
 *   "errors": []
 * }
 */
const errorHandler = (err, req, res, next) => {
  console.error('API Error:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    url: req.originalUrl,
    method: req.method
  });

  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode || 500);

  const isDatabaseConnectionError = (
    err.name === 'SequelizeConnectionError' ||
    err.name === 'SequelizeConnectionRefusedError' ||
    err.name === 'SequelizeHostNotFoundError' ||
    err.name === 'SequelizeHostNotReachableError' ||
    err.name === 'SequelizeInvalidConnectionError' ||
    err.name === 'SequelizeConnectionTimedOutError' ||
    err.parent?.code === 'ECONNREFUSED' ||
    err.original?.code === 'ECONNREFUSED'
  );

  if (isDatabaseConnectionError) {
    console.error('❌ Database Connection Error Encountered:', {
      errorName: err.name,
      message: err.message,
      code: err.parent?.code || err.original?.code,
      recommendation: 'Please verify that XAMPP MariaDB is running on port 3306.'
    });

    return res.status(503).json({
      success: false,
      message: 'Database service is temporarily unavailable. Please verify database connectivity.',
      errors: [err.message]
    });
  }

  // Sequelize validation error handling
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.errors ? err.errors.map(e => ({ field: e.path, message: e.message })) : [err.message]
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid authentication token',
      errors: [err.message]
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Authentication token has expired',
      errors: [err.message]
    });
  }

  // Multer file upload errors
  if (err.name === 'MulterError') {
    let msg = err.message || 'File upload failed';
    if (err.code === 'LIMIT_FILE_SIZE') {
      msg = 'Each image must be 2 MB or smaller.';
    } else if (err.code === 'LIMIT_FILE_COUNT' || err.code === 'LIMIT_UNEXPECTED_FILE') {
      msg = 'Maximum 3 images are allowed.';
    }
    return res.status(400).json({
      success: false,
      message: msg,
      errors: [{ field: 'images', message: msg }]
    });
  }

  // Default response
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    errors: err.errors || (process.env.NODE_ENV === 'development' && err.stack ? [err.stack] : [])
  });
};

module.exports = errorHandler;
