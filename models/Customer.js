// models/Customer.js
const pool = require('../db');

class Customer {
  static async create({ session_id, table_id, avatar_emoji, nickname, is_ordering = true, payment_method = 'cash', avatar_order = 0 }) {
    const [result] = await pool.query(
      `INSERT INTO customers (session_id, table_id, avatar_emoji, nickname, is_ordering, payment_method, avatar_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [session_id, table_id, avatar_emoji, nickname, is_ordering, payment_method, avatar_order]
    );
    return result.insertId;
  }

  static async getBySession(session_id) {
    const [rows] = await pool.query('SELECT * FROM customers WHERE session_id = ? ORDER BY avatar_order', [session_id]);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM customers WHERE id = ?', [id]);
    return rows[0];
  }

  static async update(id, data) {
    const fields = [], values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    await pool.query(`UPDATE customers SET ${fields.join(', ')} WHERE id = ?`, values);
    return true;
  }

  static async remove(id) {
    await pool.query('DELETE FROM customers WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Customer;
