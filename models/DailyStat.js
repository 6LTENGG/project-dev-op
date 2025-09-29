// models/DailyStat.js
const pool = require('../db');

class DailyStat {
  static async getByDate(date) {
    const [rows] = await pool.query('SELECT * FROM daily_stats WHERE date = ?', [date]);
    return rows[0];
  }

  static async upsert(date, { total_orders = 0, total_revenue = 0, total_customers = 0, avg_order_value = 0, avg_wait_time = 0 }) {
    await pool.query(
      `INSERT INTO daily_stats (date, total_orders, total_revenue, total_customers, avg_order_value, avg_wait_time)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE total_orders = VALUES(total_orders), total_revenue = VALUES(total_revenue), total_customers = VALUES(total_customers), avg_order_value = VALUES(avg_order_value), avg_wait_time = VALUES(avg_wait_time)`,
      [date, total_orders, total_revenue, total_customers, avg_order_value, avg_wait_time]
    );
    return true;
  }
}

module.exports = DailyStat;
