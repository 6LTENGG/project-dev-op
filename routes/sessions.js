// routes/sessions.js
const express = require('express');
const router = express.Router();
const DiningSession = require('../models/DiningSession');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const id = await DiningSession.create(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/end/:session_id', async (req, res) => {
  try {
    await DiningSession.end(req.params.session_id, req.body || {});
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:session_id', async (req, res) => {
  try {
    const row = await DiningSession.getBySession(req.params.session_id);
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
