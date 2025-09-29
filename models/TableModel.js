// models/TableModel.js
const pool = require('../db');

class TableModel {
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM tables ORDER BY table_number');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM tables WHERE id = ?', [id]);
    return rows[0];
  }

  static async getByNumber(table_number) {
    const [rows] = await pool.query('SELECT * FROM tables WHERE table_number = ?', [table_number]);
    return rows[0];
  }

  static async create({ table_number, qr_code, seats = 4, status = 'free', is_active = true }) {
    const [result] = await pool.query(
      'INSERT INTO tables (table_number, qr_code, seats, status, is_active) VALUES (?, ?, ?, ?, ?)',
      [table_number, qr_code, seats, status, is_active]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const fields = [], values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    const sql = `UPDATE tables SET ${fields.join(', ')} WHERE id = ?`;
    await pool.query(sql, values);
    return true;
  }

  static async remove(id) {
    await pool.query('DELETE FROM tables WHERE id = ?', [id]);
    return true;
  }
}

module.exports = TableModel;
