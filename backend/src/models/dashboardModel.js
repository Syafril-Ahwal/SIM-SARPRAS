import pool from '../config/database.js';

export const DashboardModel = {
  async getStats() {
    const [[totalAssets]] = await pool.query('SELECT COUNT(*) AS total, SUM(quantity) AS total_units FROM assets');
    const [[saranaCount]] = await pool.query("SELECT COUNT(*) AS total FROM assets WHERE asset_type = 'sarana'");
    const [[prasaranaCount]] = await pool.query("SELECT COUNT(*) AS total FROM assets WHERE asset_type = 'prasarana'");
    const [[borrowedCount]] = await pool.query("SELECT COUNT(*) AS total FROM loans WHERE status IN ('active', 'approved')");
    const [[pendingLoans]] = await pool.query("SELECT COUNT(*) AS total FROM loans WHERE status = 'pending'");
    const [[maintenanceCount]] = await pool.query("SELECT COUNT(*) AS total FROM maintenance_records WHERE status IN ('antrean', 'proses')");
    const [[totalValue]] = await pool.query('SELECT SUM(price * quantity) AS total FROM assets');

    const [conditionDist] = await pool.query(`
      SELECT condition_status, COUNT(*) as count 
      FROM assets 
      GROUP BY condition_status
    `);

    const [categoryDist] = await pool.query(`
      SELECT c.name, COUNT(a.id) as count 
      FROM categories c 
      LEFT JOIN assets a ON c.id = a.category_id 
      GROUP BY c.id
    `);

    const [recentActivities] = await pool.query(`
      SELECT l.id, l.loan_code, l.status, l.borrow_date, l.expected_return_date, l.actual_return_date, l.created_at, u.full_name as user_name, a.name as asset_name
      FROM loans l
      JOIN users u ON l.user_id = u.id
      JOIN assets a ON l.asset_id = a.id
      ORDER BY l.created_at DESC
      LIMIT 6
    `);

    return {
      metrics: {
        total_assets: totalAssets.total || 0,
        total_units: totalAssets.total_units || 0,
        sarana_count: saranaCount.total || 0,
        prasarana_count: prasaranaCount.total || 0,
        active_loans: borrowedCount.total || 0,
        pending_loans: pendingLoans.total || 0,
        under_maintenance: maintenanceCount.total || 0,
        total_asset_value: totalValue.total || 0
      },
      condition_distribution: conditionDist,
      category_distribution: categoryDist,
      recent_activities: recentActivities
    };
  }
};
