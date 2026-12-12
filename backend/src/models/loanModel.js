import pool from '../config/database.js';

export const LoanModel = {
  async getAll({ status, user_id, search, limit = 100, offset = 0 } = {}) {
    let query = `
      SELECT 
        l.*,
        u.full_name AS borrower_name,
        u.email AS borrower_email,
        u.department AS borrower_department,
        u.phone AS borrower_phone,
        a.name AS asset_name,
        a.asset_code,
        a.unit AS asset_unit,
        a.image_url AS asset_image,
        approver.full_name AS approver_name
      FROM loans l
      JOIN users u ON l.user_id = u.id
      JOIN assets a ON l.asset_id = a.id
      LEFT JOIN users approver ON l.approved_by = approver.id
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      query += ` AND l.status = ?`;
      params.push(status);
    }

    if (user_id) {
      query += ` AND l.user_id = ?`;
      params.push(user_id);
    }

    if (search) {
      query += ` AND (l.loan_code LIKE ? OR u.full_name LIKE ? OR a.name LIKE ?)`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    query += ` ORDER BY l.id DESC LIMIT ? OFFSET ?`;
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT 
        l.*,
        u.full_name AS borrower_name,
        u.email AS borrower_email,
        u.department AS borrower_department,
        u.phone AS borrower_phone,
        a.name AS asset_name,
        a.asset_code,
        a.unit AS asset_unit,
        a.image_url AS asset_image,
        approver.full_name AS approver_name
      FROM loans l
      JOIN users u ON l.user_id = u.id
      JOIN assets a ON l.asset_id = a.id
      LEFT JOIN users approver ON l.approved_by = approver.id
      WHERE l.id = ?
      LIMIT 1
    `, [id]);
    return rows[0] || null;
  },

  async create(data) {
    const {
      loan_code,
      user_id,
      asset_id,
      quantity_borrowed = 1,
      borrow_date,
      expected_return_date,
      purpose,
      status = 'pending',
      notes = null
    } = data;

    const [result] = await pool.query(`
      INSERT INTO loans (
        loan_code, user_id, asset_id, quantity_borrowed,
        borrow_date, expected_return_date, purpose, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      loan_code, user_id, asset_id, quantity_borrowed,
      borrow_date, expected_return_date, purpose, status, notes
    ]);
    return result.insertId;
  },

  async updateStatus(id, { status, approved_by = null, rejection_reason = null, notes = null }) {
    const [result] = await pool.query(`
      UPDATE loans 
      SET status = ?, approved_by = ?, rejection_reason = ?, notes = COALESCE(?, notes)
      WHERE id = ?
    `, [status, approved_by, rejection_reason, notes, id]);
    return result.affectedRows;
  },

  async markReturned(id, actual_return_date) {
    const [result] = await pool.query(`
      UPDATE loans 
      SET status = 'returned', actual_return_date = ?
      WHERE id = ?
    `, [actual_return_date, id]);
    return result.affectedRows;
  }
};
