// models/Category.js
const pool = require('../db');

class Category {
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY sort_order');
    return rows;
  }

  static async getActive() {
    const [rows] = await pool.query('SELECT * FROM categories WHERE is_active = TRUE ORDER BY sort_order');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM categories WHERE id = ?', [id]);
    return rows[0];
  }

  static async create({ name_en, name_th, slug, sort_order = 0, is_active = true }) {
    const [result] = await pool.query(
      'INSERT INTO categories (name_en, name_th, slug, sort_order, is_active) VALUES (?, ?, ?, ?, ?)',
      [name_en, name_th, slug, sort_order, is_active]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    const sql = `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`;
    await pool.query(sql, values);
    return true;
  }

  static async remove(id) {
    await pool.query('DELETE FROM categories WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Category;
