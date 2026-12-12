import pool from '../config/database.js';

export const UserModel = {
  async findByUsername(username) {
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ? LIMIT 1', [username]);
    return rows[0] || null;
  },

  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, username, email, full_name, role, department, phone, avatar_url, created_at FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  async create({ username, email, password_hash, full_name, role = 'peminjam', department = 'Umum', phone = null }) {
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password_hash, full_name, role, department, phone) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [username, email, password_hash, full_name, role, department, phone]
    );
    return result.insertId;
  },

  async update(id, { full_name, username, email, password_hash, role, department, phone }) {
    const fields = [];
    const values = [];

    if (full_name !== undefined) { fields.push('full_name = ?'); values.push(full_name); }
    if (username !== undefined) { fields.push('username = ?'); values.push(username); }
    if (email !== undefined) { fields.push('email = ?'); values.push(email); }
    if (password_hash !== undefined) { fields.push('password_hash = ?'); values.push(password_hash); }
    if (role !== undefined) { fields.push('role = ?'); values.push(role); }
    if (department !== undefined) { fields.push('department = ?'); values.push(department); }
    if (phone !== undefined) { fields.push('phone = ?'); values.push(phone); }

    if (fields.length === 0) return;

    values.push(id);
    await pool.query(`UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = ?`, values);
  },

  async delete(id) {
    await pool.query('DELETE FROM users WHERE id = ?', [id]);
  },

  async getAll() {
    const [rows] = await pool.query(
      'SELECT id, username, email, full_name, role, department, phone, created_at FROM users ORDER BY role ASC, full_name ASC'
    );
    return rows;
  }
};
