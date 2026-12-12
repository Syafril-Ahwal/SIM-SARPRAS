import { MaintenanceModel } from '../models/maintenanceModel.js';
import { AssetModel } from '../models/assetModel.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const MaintenanceController = {
  async getAll(req, res) {
    try {
      const { status } = req.query;
      const records = await MaintenanceModel.getAll({ status });
      return successResponse(res, 'Daftar pemeliharaan & perbaikan berhasil dimuat.', records);
    } catch (err) {
      console.error('Maintenance getAll error:', err);
      return errorResponse(res, 'Gagal mengambil data pemeliharaan.', 500);
    }
  },

  async getById(req, res) {
    try {
      const record = await MaintenanceModel.findById(req.params.id);
      if (!record) {
        return errorResponse(res, 'Data pemeliharaan tidak ditemukan.', 404);
      }
      return successResponse(res, 'Detail tiket pemeliharaan berhasil dimuat.', record);
    } catch (err) {
      return errorResponse(res, 'Gagal mengambil detail tiket pemeliharaan.', 500);
    }
  },

  async create(req, res) {
    try {
      const {
        asset_id,
        issue_description,
        maintenance_type = 'perbaikan_ringan',
        cost = 0,
        technician_name,
        notes
      } = req.body;

      if (!asset_id || !issue_description) {
        return errorResponse(res, 'Aset dan deskripsi kendala wajib diisi.', 400);
      }

      const randomPart = Math.floor(100 + Math.random() * 900);
      const ticket_code = `TCK-${Date.now().toString().slice(-4)}${randomPart}`;

      const insertId = await MaintenanceModel.create({
        ticket_code,
        asset_id: Number(asset_id),
        reported_by: req.user.id,
        issue_description,
        maintenance_type,
        status: 'antrean',
        cost: Number(cost) || 0,
        technician_name,
        start_date: new Date().toISOString().split('T')[0],
        notes
      });

      // Update asset availability status to 'dalam_perbaikan'
      await AssetModel.update(asset_id, {
        availability_status: 'dalam_perbaikan'
      });

      const newRecord = await MaintenanceModel.findById(insertId);
      return successResponse(res, 'Tiket perbaikan aset berhasil dibuat.', newRecord, 201);
    } catch (err) {
      console.error('Maintenance create error:', err);
      return errorResponse(res, 'Gagal membuat tiket perbaikan.', 500);
    }
  },

  async update(req, res) {
    try {
      const { status, cost, technician_name, completion_date, notes } = req.body;
      const record = await MaintenanceModel.findById(req.params.id);

      if (!record) {
        return errorResponse(res, 'Tiket pemeliharaan tidak ditemukan.', 404);
      }

      await MaintenanceModel.update(req.params.id, {
        status,
        cost: cost !== undefined ? Number(cost) : undefined,
        technician_name,
        completion_date: status === 'selesai' ? (completion_date || new Date().toISOString().split('T')[0]) : null,
        notes
      });

      // If status completed, restore asset to available and 'baik'
      if (status === 'selesai') {
        await AssetModel.update(record.asset_id, {
          availability_status: 'tersedia',
          condition_status: 'baik'
        });
      }

      const updated = await MaintenanceModel.findById(req.params.id);
      return successResponse(res, 'Status pemeliharaan berhasil diperbarui.', updated);
    } catch (err) {
      console.error('Maintenance update error:', err);
      return errorResponse(res, 'Gagal memperbarui status pemeliharaan.', 500);
    }
  }
};
