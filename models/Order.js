// models/Order.js
const pool = require('../db');

class Order {
  // Create order and optionally order_items within a transaction
  static async create({ order_number, session_id, table_id, tax_amount = 0, service_charge = 0, status = 'pending', queue_number = '', estimated_time = 20, special_instructions = '' }) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [res] = await conn.query(
        `INSERT INTO orders (order_number, session_id, table_id, tax_amount, service_charge, status, payment_status, queue_number, estimated_time, special_instructions)
         VALUES (?, ?, ?, ?, ?, ?, 'unpaid', ?, ?, ?)`,
        [order_number, session_id, table_id, tax_amount, service_charge, status, queue_number, estimated_time, special_instructions]
      );
      const insertId = res.insertId;
      await conn.commit();
      return insertId;
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
    return rows[0];
  }

  static async getActive() {
    const [rows] = await pool.query("SELECT * FROM orders WHERE status NOT IN ('served', 'cancelled') ORDER BY created_at ASC");
    return rows;
  }

  static async update(id, data) {
    const fields = [], values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    await pool.query(`UPDATE orders SET ${fields.join(', ')} WHERE id = ?`, values);
    return true;
  }

  static async addOrderItems(order_id, items = []) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      for (const it of items) {
        const { customer_id, menu_item_id, quantity = 1, unit_price, total_price, spicy_level = 0, protein_choice = 'Original', special_notes = '' } = it;
        await conn.query(
          `INSERT INTO order_items (order_id, customer_id, menu_item_id, quantity, unit_price, total_price, spicy_level, protein_choice, special_notes) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [order_id, customer_id, menu_item_id, quantity, unit_price, total_price, spicy_level, protein_choice, special_notes]
        );
      }
      // Update orders total_amount by summing order_items
      await conn.query(
        `UPDATE orders SET total_amount = IFNULL((SELECT SUM(total_price) FROM order_items WHERE order_id = ?), 0) WHERE id = ?`,
        [order_id, order_id]
      );
      await conn.commit();
      return true;
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }

  static async delete(id) {
    await pool.query('DELETE FROM orders WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Order;
