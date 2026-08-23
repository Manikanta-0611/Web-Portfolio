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

    // 2. Insert into Supabase database if configured
    if (supabase) {
      const { data, error } = await supabase
        .from('contacts')
        .insert([
          {
            name,
            email,
            subject: subject || 'Portfolio Contact Form Submission',
            message,
            created_at: createdAt
          }
        ])
        .select();

      if (error) {
        console.error('❌ Supabase Database Error:', error);
        return res.status(500).json({
          success: false,
          message: 'Failed to record contact message in database.',
          error: error.message
        });
      }

      console.log('✅ Contact form saved to Supabase:', data);
      return res.status(200).json({
        success: true,
        message: 'Thank you for your message! I will get back to you shortly.',
        data: data[0]
      });
    } else {
      // Offline / Mock fallback for local testing without Supabase API keys
      console.log('ℹ️ [Mock Mode] Received contact submission:', { name, email, subject, message, createdAt });
      return res.status(200).json({
        success: true,
        message: 'Thank you for your message! (Simulated submission - configure SUPABASE_URL in server/.env for production persistence).',
        data: { id: 'mock-id-' + Date.now(), name, email, subject, message, created_at: createdAt }
      });
    }
  } catch (err) {
    console.error('❌ Internal Server Error:', err);
    return res.status(500).json({
      success: false,
      message: 'An unexpected internal server error occurred.',
      error: err.message
    });
  }
});

module.exports = router;
