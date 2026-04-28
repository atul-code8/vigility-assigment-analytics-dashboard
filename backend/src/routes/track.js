const express = require('express');
const FeatureClick = require('../models/FeatureClick');
const auth = require('../middleware/auth');

const router = express.Router();

// Track feature click
router.post('/', auth, async (req, res) => {
  try {
    const { feature_name, timestamp } = req.body;

    const click = await FeatureClick.create({
      user_id: req.user.id,
      feature_name,
      timestamp: timestamp || new Date()
    });

    res.status(201).json({
      success: true,
      clickId: click.id
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
