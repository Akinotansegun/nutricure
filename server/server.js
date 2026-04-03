const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// ── Security Middleware ──────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

// ── Rate Limiting ────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.'
});
app.use('/api', limiter);

// ── Body Parser ──────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// ── Database Connection ──────────────────────────────
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/nutricure')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch((err) => console.log('❌ MongoDB Connection Error:', err));

// ── Routes ───────────────────────────────────────────
app.use('/api/symptoms',   require('./routes/symptoms'));
app.use('/api/remedies',   require('./routes/remedies'));
app.use('/api/nutrition',  require('./routes/nutrition'));
app.use('/api/conditions', require('./routes/conditions'));

// ── Health Check ─────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message:  '🌿 NutriCure API is running!',
    version:  '1.0.0',
    status:   'healthy',
    tagline:  'When diet is correct, medicine is of no need.'
  });
});

// ── Global Error Handler ─────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error:   process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// ── Start Server ─────────────────────────────────────
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🌿 NutriCure Server running on http://localhost:${PORT}`);
});