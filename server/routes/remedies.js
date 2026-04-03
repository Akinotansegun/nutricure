const express = require('express');
const router  = express.Router();
const { remedies, nutritionFoods } = require('../services/remedyData');

// ── Get All Remedies ──────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, tag } = req.query;
    let filtered = [...remedies];

    if (category) {
      filtered = filtered.filter(r =>
        r.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (tag) {
      filtered = filtered.filter(r =>
        r.tags.includes(tag.toLowerCase())
      );
    }

    res.json({ success: true, data: filtered });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Single Remedy ─────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const remedy = remedies.find(r => r.id === req.params.id);

    if (!remedy) {
      return res.status(404).json({
        success: false,
        message: 'Remedy not found'
      });
    }

    res.json({ success: true, data: remedy });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Remedies by Condition ─────────────────────────
router.get('/condition/:conditionId', async (req, res) => {
  try {
    const filtered = remedies.filter(r =>
      r.conditions.includes(req.params.conditionId)
    );

    res.json({ success: true, data: filtered });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get All Categories ────────────────────────────────
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = [...new Set(remedies.map(r => r.category))];
    res.json({ success: true, data: categories });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;