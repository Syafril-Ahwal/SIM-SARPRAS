import pool from '../config/database.js';

export const MaintenanceModel = {
  async getAll({ status, limit = 100 } = {}) {
    let query = `
      SELECT 
        m.*,
        a.name AS asset_name,
        a.asset_code,
        a.image_url AS asset_image,
        u.full_name AS reporter_name
      FROM maintenance_records m
      JOIN assets a ON m.asset_id = a.id
      JOIN users u ON m.reported_by = u.id
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      query += ` AND m.status = ?`;
      params.push(status);
    }

    query += ` ORDER BY m.id DESC LIMIT ?`;
    params.push(Number(limit));

    const [rows] = await pool.query(query, params);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT 
        m.*,
        a.name AS asset_name,
        a.asset_code,
        a.image_url AS asset_image,
        u.full_name AS reporter_name
      FROM maintenance_records m
      JOIN assets a ON m.asset_id = a.id
      JOIN users u ON m.reported_by = u.id
      WHERE m.id = ?
      LIMIT 1
    `, [id]);
    return rows[0] || null;
  },

  async create(data) {
    const {
      ticket_code,
      asset_id,
      reported_by,
      issue_description,
      maintenance_type = 'perbaikan_ringan',
      status = 'antrean',
      cost = 0,
      technician_name = null,
      start_date = null,
      notes = null
    } = data;

    const [result] = await pool.query(`
      INSERT INTO maintenance_records (
        ticket_code, asset_id, reported_by, issue_description,
        maintenance_type, status, cost, technician_name, start_date, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      ticket_code, asset_id, reported_by, issue_description,
      maintenance_type, status, cost, technician_name, start_date, notes
    ]);
    return result.insertId;
  },

  async update(id, { status, cost, technician_name, completion_date, notes }) {
    const [result] = await pool.query(`
      UPDATE maintenance_records
      SET status = COALESCE(?, status),
          cost = COALESCE(?, cost),
          technician_name = COALESCE(?, technician_name),
          completion_date = COALESCE(?, completion_date),
          notes = COALESCE(?, notes)
      WHERE id = ?
    `, [status, cost, technician_name, completion_date, notes, id]);
    return result.affectedRows;
  }
};
