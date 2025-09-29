// routes/stats.js
const express = require('express');
const router = express.Router();
const DailyStat = require('../models/DailyStat');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

router.get('/:date', authenticateToken, authorizeRoles('admin','manager'), async (req, res) => {
  try {
    const row = await DailyStat.getByDate(req.params.date);
    res.json(row || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:date', authenticateToken, authorizeRoles('admin','manager'), async (req, res) => {
  try {
    await DailyStat.upsert(req.params.date, req.body);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
