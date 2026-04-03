const express = require('express');
const router  = express.Router();
const { conditions } = require('../services/conditionsData');

// ── Get All Conditions ────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, severity } = req.query;
    let filtered = [...conditions];

    if (category) {
      filtered = filtered.filter(c =>
        c.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (severity) {
      filtered = filtered.filter(c =>
        c.severity.toLowerCase() === severity.toLowerCase()
      );
    }

    const simplified = filtered.map(c => ({
      id:          c.id,
      name:        c.name,
      category:    c.category,
      severity:    c.severity,
      description: c.description,
      symptoms:    c.symptoms,
      keywords:    c.keywords,
    }));

    res.json({ success: true, data: simplified });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Single Condition with Full Prescription ───────
router.get('/:id', async (req, res) => {
  try {
    const condition = conditions.find(c => c.id === req.params.id);

    if (!condition) {
      return res.status(404).json({
        success: false,
        message: 'Condition not found'
      });
    }

    res.json({ success: true, data: condition });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Conditions by Category ────────────────────────
router.get('/category/:category', async (req, res) => {
  try {
    const filtered = conditions.filter(c =>
      c.category.toLowerCase() === req.params.category.toLowerCase()
    );

    res.json({ success: true, data: filtered });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get All Categories ────────────────────────────────
router.get('/meta/categories', async (req, res) => {
  try {
    const cats = [...new Set(conditions.map(c => c.category))];
    res.json({ success: true, data: cats });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;