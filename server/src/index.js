const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// Security Headers & Cross-Origin Middleware
app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || /^http:\/\/(localhost|127\.0\.0\.1):(5173|5174|5175|3000)$/.test(origin) || origin === CLIENT_ORIGIN) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Body Parser Middleware
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    contactConfigured: Boolean(require('./config/supabase').supabase),
    timestamp: new Date().toISOString(),
    service: 'Executive Portfolio Backend Service'
  });
});

// Contact Route Handler
app.use('/api/contact', contactRouter);

// Serve static frontend assets built by Vite in production
const clientDistPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientDistPath));

// SPA Catch-all Route for client navigation
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, 'index.html'), (err) => {
    if (err) {
      next();
    }
  });
});

// 404 Route Handler for unhandled API requests
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Start Express Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Executive Portfolio Express Server running on port ${PORT}`);
});
