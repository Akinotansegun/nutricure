const express = require('express');
const router  = express.Router();
const { nutritionFoods } = require('../services/remedyData');

// ── Get All Nutrition Foods ───────────────────────────
router.get('/', async (req, res) => {
  try {
    const { type, condition } = req.query;
    let filtered = [...nutritionFoods];

    if (type) {
      filtered = filtered.filter(f =>
        f.type.toLowerCase().includes(type.toLowerCase())
      );
    }

    if (condition) {
      filtered = filtered.filter(f =>
        f.conditions.includes(condition)
      );
    }

    res.json({ success: true, data: filtered });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Single Food ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const food = nutritionFoods.find(f => f.id === req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.json({ success: true, data: food });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get Food Types ────────────────────────────────────
router.get('/meta/types', async (req, res) => {
  try {
    const types = [...new Set(nutritionFoods.map(f => f.type))];
    res.json({ success: true, data: types });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;