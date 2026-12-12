import pool from '../config/database.js';

export const AssetModel = {
  async getAll({ search, category_id, location_id, condition_status, availability_status, asset_type, limit = 100, offset = 0 } = {}) {
    let query = `
      SELECT 
        a.*,
        c.name AS category_name,
        c.type AS category_type,
        l.name AS location_name,
        l.building AS location_building,
        l.floor AS location_floor
      FROM assets a
      JOIN categories c ON a.category_id = c.id
      JOIN locations l ON a.location_id = l.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.brand LIKE ? OR a.specification LIKE ?)`;
      const s = `%${search}%`;
      params.push(s, s, s, s);
    }

    if (category_id) {
      query += ` AND a.category_id = ?`;
      params.push(category_id);
    }

    if (location_id) {
      query += ` AND a.location_id = ?`;
      params.push(location_id);
    }

    if (condition_status) {
      query += ` AND a.condition_status = ?`;
      params.push(condition_status);
    }

    if (availability_status) {
      query += ` AND a.availability_status = ?`;
      params.push(availability_status);
    }

    if (asset_type) {
      query += ` AND a.asset_type = ?`;
      params.push(asset_type);
    }

    query += ` ORDER BY a.id DESC LIMIT ? OFFSET ?`;
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);
    return rows;
  },

  async countAll({ search, category_id, location_id, condition_status, availability_status, asset_type } = {}) {
    let query = `SELECT COUNT(*) AS total FROM assets a WHERE 1=1`;
    const params = [];

    if (search) {
      query += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.brand LIKE ?)`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    if (category_id) {
      query += ` AND a.category_id = ?`;
      params.push(category_id);
    }

    if (location_id) {
      query += ` AND a.location_id = ?`;
      params.push(location_id);
    }

    if (condition_status) {
      query += ` AND a.condition_status = ?`;
      params.push(condition_status);
    }

    if (availability_status) {
      query += ` AND a.availability_status = ?`;
      params.push(availability_status);
    }

    if (asset_type) {
      query += ` AND a.asset_type = ?`;
      params.push(asset_type);
    }

    const [rows] = await pool.query(query, params);
    return rows[0].total;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT 
        a.*,
        c.name AS category_name,
        c.type AS category_type,
        l.name AS location_name,
        l.building AS location_building,
        l.floor AS location_floor,
        l.pic_name AS location_pic
      FROM assets a
      JOIN categories c ON a.category_id = c.id
      JOIN locations l ON a.location_id = l.id
      WHERE a.id = ?
      LIMIT 1
    `, [id]);
    return rows[0] || null;
  },

  async findByCode(asset_code) {
    const [rows] = await pool.query('SELECT * FROM assets WHERE asset_code = ? LIMIT 1', [asset_code]);
    return rows[0] || null;
  },

  async create(data) {
    const {
      asset_code,
      name,
      category_id,
      location_id,
      asset_type = 'sarana',
      condition_status = 'baik',
      availability_status = 'tersedia',
      quantity = 1,
      available_quantity = 1,
      unit = 'Unit',
      acquisition_date = null,
      price = 0,
      brand = null,
      specification = null,
      image_url = null,
      qr_code = null
    } = data;

    const [result] = await pool.query(`
      INSERT INTO assets (
        asset_code, name, category_id, location_id, asset_type,
        condition_status, availability_status, quantity, available_quantity,
        unit, acquisition_date, price, brand, specification, image_url, qr_code
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      asset_code, name, category_id, location_id, asset_type,
      condition_status, availability_status, quantity, available_quantity,
      unit, acquisition_date, price, brand, specification, image_url, qr_code || `QR-${asset_code}`
    ]);
    return result.insertId;
  },

  async update(id, data) {
    const fields = [];
    const params = [];

    const allowedKeys = [
      'asset_code', 'name', 'category_id', 'location_id', 'asset_type',
      'condition_status', 'availability_status', 'quantity', 'available_quantity',
      'unit', 'acquisition_date', 'price', 'brand', 'specification', 'image_url'
    ];

    for (const key of allowedKeys) {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        params.push(data[key]);
      }
    }

    if (fields.length === 0) return 0;

    params.push(id);
    const [result] = await pool.query(`UPDATE assets SET ${fields.join(', ')} WHERE id = ?`, params);
    return result.affectedRows;
  },

  async delete(id) {
    const [result] = await pool.query('DELETE FROM assets WHERE id = ?', [id]);
    return result.affectedRows;
  },

  async getCategories() {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY name ASC');
    return rows;
  },

  async getLocations() {
    const [rows] = await pool.query('SELECT * FROM locations ORDER BY building ASC, name ASC');
    return rows;
  }
};
