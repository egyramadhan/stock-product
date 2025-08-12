const { body, validationResult } = require('express-validator');

const validateProduct = [
  // Name is required
  body('name')
    .notEmpty()
    .withMessage('Product name is required'),
  
  // Price must be a positive number
  body('price')
    .isFloat({ min: 0.01 })
    .withMessage('Price must be a positive number'),
  
  // Stock must be a positive number
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be a positive number'),
  
  // Validation result handler
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateProduct };