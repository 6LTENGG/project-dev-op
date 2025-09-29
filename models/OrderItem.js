// models/OrderItem.js
const pool = require('../db');

class OrderItem {
  static async getByOrder(order_id) {
    const [rows] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [order_id]);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM order_items WHERE id = ?', [id]);
    return rows[0];
  }

  static async update(id, data) {
    const fields = [], values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    await pool.query(`UPDATE order_items SET ${fields.join(', ')} WHERE id = ?`, values);
    return true;
  }

  static async remove(id) {
    await pool.query('DELETE FROM order_items WHERE id = ?', [id]);
    return true;
  }
}

module.exports = OrderItem;
