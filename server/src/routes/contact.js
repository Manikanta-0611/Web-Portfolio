const express = require('express');
const { body, validationResult } = require('express-validator');
const { supabase } = require('../config/supabase');

const router = express.Router();

// Validation middleware for contact form submission
const validateContactInput = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message content is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters'),
  body('subject')
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Subject must not exceed 150 characters')
];

/**
 * POST /api/contact
 * Handles personal portfolio contact form submissions
 */
router.post('/', validateContactInput, async (req, res) => {
  try {
    // 1. Check for input validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your form input.',
        errors: errors.array().map(err => ({ field: err.path, message: err.msg }))
      });
    }

    const { name, email, message, subject } = req.body;
    const createdAt = new Date().toISOString();

    if (!supabase) {
      return res.status(503).json({ success: false, message: 'Contact storage is unavailable. Please try again later.' });
    }
    // A successful insert is enough. Never request read access to private messages.
    const { error } = await supabase.from('contacts').insert([{
      name, email, subject: subject || 'Portfolio Contact Form Submission',
      message, created_at: createdAt
    }]);
    if (error) {
      console.error('Contact storage rejected the insert', error.code);
      return res.status(502).json({ success: false, message: 'Message not saved. Please try again later.' });
    }
    return res.json({ success: true, message: 'Thank you! Your message has been saved.' });
  } catch {
    return res.status(500).json({ success: false, message: 'Message not saved. Please try again later.' });
  }
});

module.exports = router;
