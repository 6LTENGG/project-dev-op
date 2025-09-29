// models/MenuItem.js
const pool = require('../db');

class MenuItem {
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM menu_items ORDER BY sort_order');
    return rows;
  }

  static async getAvailable() {
    const [rows] = await pool.query('SELECT * FROM menu_items WHERE is_available = TRUE ORDER BY sort_order');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM menu_items WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const {
      category_id, name_en, name_th, description_en = null, description_th = null,
      price, icon = '🍽️', image_url = null, is_vegetarian = false,
      is_spicy = false, is_popular = false, is_available = true,
      preparation_time = 15, sort_order = 0
    } = data;

    const [result] = await pool.query(
      `INSERT INTO menu_items 
      (category_id, name_en, name_th, description_en, description_th, price, icon, image_url, is_vegetarian, is_spicy, is_popular, is_available, preparation_time, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [category_id, name_en, name_th, description_en, description_th, price, icon, image_url, is_vegetarian, is_spicy, is_popular, is_available, preparation_time, sort_order]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const fields = [], values = [];
    Object.entries(data).forEach(([k, v]) => { fields.push(`${k} = ?`); values.push(v); });
    values.push(id);
    const sql = `UPDATE menu_items SET ${fields.join(', ')} WHERE id = ?`;
    await pool.query(sql, values);
    return true;
  }

  static async remove(id) {
    await pool.query('DELETE FROM menu_items WHERE id = ?', [id]);
    return true;
  }
}

module.exports = MenuItem;
