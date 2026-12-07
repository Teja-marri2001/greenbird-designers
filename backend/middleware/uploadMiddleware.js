'use strict';

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

// Target directory for custom request images
const uploadDir = path.join(__dirname, '..', 'uploads', 'custom-requests');
const productUploadDir = path.join(__dirname, '..', 'uploads', 'products');

// Ensure upload directories exist synchronously on startup
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
if (!fs.existsSync(productUploadDir)) {
  fs.mkdirSync(productUploadDir, { recursive: true });
}

// Upload constraint constants
const MAX_FILES = 3;
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB max per image (Total max: 3 * 2 MB = 6 MB)

// Storage configuration with sanitized, collision-safe unique filenames
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBaseName = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .substring(0, 30);
    const datePrefix = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = crypto.randomBytes(4).toString('hex');
    const safeFilename = `${datePrefix}_${randomHex}_${cleanBaseName}${ext}`;
    cb(null, safeFilename);
  }
});

// Strict MIME and extension validation
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const mimeType = file.mimetype.toLowerCase();

  const isExtAllowed = ALLOWED_EXTENSIONS.includes(ext);
  const isMimeAllowed = ALLOWED_MIME_TYPES.includes(mimeType);

  if (isExtAllowed && isMimeAllowed) {
    cb(null, true);
  } else {
    const error = new Error('Only JPG, JPEG, PNG and WebP images are allowed.');
    error.statusCode = 400;
    error.code = 'INVALID_FILE_TYPE';
    cb(error, false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: MAX_FILES
  }
});

/**
 * Middleware wrapper for custom request image uploads.
 * Handles both single-stage and mid-stream failure cleanup.
 */
const customRequestUpload = (req, res, next) => {
  const uploadHandler = upload.array('images', MAX_FILES);

  uploadHandler(req, res, (err) => {
    if (err) {
      // Scenario B cleanup: Clean up any files that were partially saved before error was thrown
      if (req.files && Array.isArray(req.files) && req.files.length > 0) {
        req.files.forEach(f => {
          if (f.path && fs.existsSync(f.path)) {
            try {
              fs.unlinkSync(f.path);
            } catch (unlinkErr) {
              console.error('Error cleaning up uploaded file after failure:', unlinkErr);
            }
          }
        });
      }

      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            success: false,
            message: 'Each image must be 2 MB or smaller.',
            errors: [{ field: 'images', message: 'Each image must be 2 MB or smaller.' }]
          });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
          return res.status(400).json({
            success: false,
            message: 'Maximum 3 images are allowed.',
            errors: [{ field: 'images', message: 'Maximum 3 images are allowed.' }]
          });
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
          return res.status(400).json({
            success: false,
            message: 'Maximum 3 images are allowed.',
            errors: [{ field: err.field, message: 'Maximum 3 images are allowed.' }]
          });
        }
      }

      return res.status(err.statusCode || 400).json({
        success: false,
        message: err.message || 'File upload failed',
        errors: [{ field: 'images', message: err.message }]
      });
    }

    next();
  });
};

/**
 * Utility to safely unlink an array of multer file objects
 * (Used for Scenario A: DB transaction failure cleanup)
 */
const cleanupUploadedFiles = (files) => {
  if (!files || !Array.isArray(files)) return;
  files.forEach(file => {
    const filePath = typeof file === 'string' ? file : file.path;
    if (filePath && fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (err) {
        console.error(`Failed to delete temporary file ${filePath}:`, err.message);
      }
    }
  });
};

const productStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, productUploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBaseName = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .substring(0, 30);
    const datePrefix = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = crypto.randomBytes(4).toString('hex');
    const safeFilename = `prod_${datePrefix}_${randomHex}_${cleanBaseName}${ext}`;
    cb(null, safeFilename);
  }
});

const productSingleUpload = multer({
  storage: productStorage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB max for high-res fashion photography
  }
}).single('image');

const productImageUpload = (req, res, next) => {
  productSingleUpload(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            success: false,
            message: 'Image size must be 5 MB or smaller.'
          });
        }
      }
      return res.status(err.statusCode || 400).json({
        success: false,
        message: err.message || 'Product image upload failed'
      });
    }
    next();
  });
};

module.exports = {
  customRequestUpload,
  productImageUpload,
  cleanupUploadedFiles,
  MAX_FILES,
  MAX_FILE_SIZE
};
