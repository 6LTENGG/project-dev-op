// models/DiningSession.js
const pool = require('../db');

class DiningSession {
  static async create({ session_id, table_id, customer_count = 1, started_at = null }) {
    const [res] = await pool.query(
      'INSERT INTO dining_sessions (session_id, table_id, customer_count, started_at) VALUES (?, ?, ?, COALESCE(?, CURRENT_TIMESTAMP))',
      [session_id, table_id, customer_count, started_at]
    );
    return res.insertId;
  }

  static async end(session_id, { ended_at = null, total_amount = 0, total_orders = 0 }) {
    await pool.query('UPDATE dining_sessions SET ended_at = COALESCE(?, CURRENT_TIMESTAMP), total_amount = ?, total_orders = ? WHERE session_id = ?', [ended_at, total_amount, total_orders, session_id]);
    return true;
  }

  static async getBySession(session_id) {
    const [rows] = await pool.query('SELECT * FROM dining_sessions WHERE session_id = ?', [session_id]);
    return rows[0];
  }
}

module.exports = DiningSession;
