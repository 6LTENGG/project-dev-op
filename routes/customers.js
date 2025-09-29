// routes/customers.js
const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const id = await Customer.create(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/session/:session_id', async (req, res) => {
  try {
    const rows = await Customer.getBySession(req.params.session_id);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authenticateToken, authorizeRoles('admin','manager','staff'), async (req, res) => {
  try {
    await Customer.update(req.params.id, req.body);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await Customer.remove(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
