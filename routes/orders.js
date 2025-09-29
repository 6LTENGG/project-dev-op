// routes/orders.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const pool = require('../db');

// Create order (with optional items array)
router.post('/', async (req, res) => {
  try {
    const { order_number, session_id, table_id, tax_amount, service_charge, status, queue_number, estimated_time, special_instructions, items } = req.body;

    // create order
    const orderId = await Order.create({ order_number, session_id, table_id, tax_amount, service_charge, status, queue_number, estimated_time, special_instructions });

    // add order items if provided
    if (Array.isArray(items) && items.length > 0) {
      await Order.addOrderItems(orderId, items);
    }

    const order = await Order.getById(orderId);
    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get active orders
router.get('/active', authenticateToken, authorizeRoles('admin','manager','staff'), async (req, res) => {
  try {
    const rows = await Order.getActive();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get order by id + its items
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.getById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Not found' });
    const items = await OrderItem.getByOrder(req.params.id);
    res.json({ order, items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update order (status, totals, etc.)
router.put('/:id', authenticateToken, authorizeRoles('admin','manager','staff'), async (req, res) => {
  try {
    await Order.update(req.params.id, req.body);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete order
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await Order.delete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
