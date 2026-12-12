import { DashboardModel } from '../models/dashboardModel.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const DashboardController = {
  async getSummary(req, res) {
    try {
      const stats = await DashboardModel.getStats();
      return successResponse(res, 'Statistik dashboard berhasil dimuat.', stats);
    } catch (err) {
      console.error('Dashboard stats error:', err);
      return errorResponse(res, 'Gagal mengambil ringkasan statistik.', 500);
    }
  }
};
