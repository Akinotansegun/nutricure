const express = require('express');
const router  = express.Router();
const { diagnose, checkEmergency } = require('../services/diagnosisEngine');

// ── Initial Symptom Submission ────────────────────────
router.post('/analyze', async (req, res) => {
  try {
    const {
      symptoms,
      age,
      gender,
      severity,
      additionalSymptoms
    } = req.body;

    if (!symptoms || symptoms.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Please describe your symptoms in more detail.'
      });
    }

    // Check emergency first
    if (checkEmergency(symptoms)) {
      return res.json({
        success:   true,
        emergency: true,
        data: {
          type:    'emergency',
          message: '🚨 Your symptoms may indicate a medical emergency!',
          action:  'Please call emergency services or go to the nearest hospital immediately.',
          numbers: {
            nigeria:       '199 or 112',
            international: '911 / 999 / 112',
          }
        }
      });
    }

    // Run diagnosis
    const result = diagnose(symptoms, {
      age,
      gender,
      severity:          severity || 5,
      additionalSymptoms: additionalSymptoms || []
    });

    res.json({ success: true, data: result });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Follow-up Answer Processing ───────────────────────
router.post('/followup', async (req, res) => {
  try {
    const {
      originalSymptoms,
      followUpAnswers,
      age,
      gender,
      severity
    } = req.body;

    // Combine original symptoms with follow-up answers
    const combinedText = `${originalSymptoms} ${Object.values(followUpAnswers).join(' ')}`;

    const result = diagnose(combinedText, {
      age,
      gender,
      severity:          severity || 5,
      additionalSymptoms: Object.values(followUpAnswers)
    });

    res.json({ success: true, data: result });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Quick Symptom Check ───────────────────────────────
router.get('/quick/:symptom', async (req, res) => {
  try {
    const { symptom } = req.params;
    const result      = diagnose(symptom, {});

    res.json({ success: true, data: result });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── Get All Conditions List ───────────────────────────
router.get('/conditions', async (req, res) => {
  try {
    const { conditions } = require('../services/conditionsData');

    const simplified = conditions.map(c => ({
      id:          c.id,
      name:        c.name,
      category:    c.category,
      severity:    c.severity,
      description: c.description,
      symptoms:    c.symptoms,
    }));

    res.json({ success: true, data: simplified });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;