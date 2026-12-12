import pool from '../config/database.js';

export const ReturnModel = {
  async getAll() {
    const [rows] = await pool.query(`
      SELECT 
        r.*,
        l.loan_code,
        l.borrow_date,
        l.expected_return_date,
        l.quantity_borrowed,
        u.full_name AS borrower_name,
        u.department AS borrower_department,
        a.name AS asset_name,
        a.asset_code,
        v.full_name AS verifier_name
      FROM asset_returns r
      JOIN loans l ON r.loan_id = l.id
      JOIN users u ON l.user_id = u.id
      JOIN assets a ON l.asset_id = a.id
      JOIN users v ON r.verified_by = v.id
      ORDER BY r.id DESC
    `);
    return rows;
  },

  async create({ loan_id, return_date, condition_on_return = 'baik', fine_amount = 0, verified_by, inspection_notes }) {
    const [result] = await pool.query(`
      INSERT INTO asset_returns (
        loan_id, return_date, condition_on_return, fine_amount, verified_by, inspection_notes
      ) VALUES (?, ?, ?, ?, ?, ?)
    `, [loan_id, return_date, condition_on_return, fine_amount, verified_by, inspection_notes]);
    return result.insertId;
  }
};
