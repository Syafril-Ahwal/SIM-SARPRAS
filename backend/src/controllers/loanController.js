import { LoanModel } from '../models/loanModel.js';
import { AssetModel } from '../models/assetModel.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const LoanController = {
  async getAll(req, res) {
    try {
      const { status, user_id, search } = req.query;

      // If normal user, filter by their own id
      const targetUserId = req.user.role === 'user' ? req.user.id : user_id;

      const loans = await LoanModel.getAll({
        status,
        user_id: targetUserId,
        search
      });

      return successResponse(res, 'Daftar peminjaman berhasil dimuat.', loans);
    } catch (err) {
      console.error('Loan getAll error:', err);
      return errorResponse(res, 'Gagal mengambil data peminjaman.', 500);
    }
  },

  async getById(req, res) {
    try {
      const loan = await LoanModel.findById(req.params.id);
      if (!loan) {
        return errorResponse(res, 'Data peminjaman tidak ditemukan.', 404);
      }
      return successResponse(res, 'Detail peminjaman berhasil dimuat.', loan);
    } catch (err) {
      return errorResponse(res, 'Gagal mengambil detail peminjaman.', 500);
    }
  },

  async create(req, res) {
    try {
      const {
        asset_id,
        quantity_borrowed = 1,
        borrow_date,
        expected_return_date,
        purpose,
        notes
      } = req.body;

      if (!asset_id || !borrow_date || !expected_return_date || !purpose) {
        return errorResponse(res, 'Aset, tanggal pinjam, estimasi kembali, dan keperluan wajib diisi.', 400);
      }

      const asset = await AssetModel.findById(asset_id);
      if (!asset) {
        return errorResponse(res, 'Aset tidak ditemukan.', 404);
      }

      if (asset.available_quantity < Number(quantity_borrowed)) {
        return errorResponse(res, `Stok aset yang tersedia tidak mencukupi (Tersedia: ${asset.available_quantity} ${asset.unit}).`, 400);
      }

      // Generate loan code: PINJAM-YYYYMM-XXXX
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '').slice(0, 6);
      const randomPart = Math.floor(100 + Math.random() * 900);
      const loan_code = `PINJAM-${dateStr}-${randomPart}`;

      const insertId = await LoanModel.create({
        loan_code,
        user_id: req.user.id,
        asset_id: Number(asset_id),
        quantity_borrowed: Number(quantity_borrowed),
        borrow_date,
        expected_return_date,
        purpose,
        status: req.user.role === 'admin' ? 'approved' : 'pending',
        notes
      });

      // If auto-approved by admin, deduct available quantity
      if (req.user.role === 'admin') {
        const newAvailable = Math.max(0, asset.available_quantity - Number(quantity_borrowed));
        await AssetModel.update(asset_id, {
          available_quantity: newAvailable,
          availability_status: newAvailable === 0 ? 'dipinjam' : asset.availability_status
        });
      }

      const newLoan = await LoanModel.findById(insertId);
      return successResponse(res, 'Pengajuan peminjaman berhasil diajukan.', newLoan, 201);
    } catch (err) {
      console.error('Loan create error:', err);
      return errorResponse(res, 'Gagal mengajukan peminjaman.', 500);
    }
  },

  async updateStatus(req, res) {
    try {
      const { status, rejection_reason, notes } = req.body;
      const loan = await LoanModel.findById(req.params.id);

      if (!loan) {
        return errorResponse(res, 'Data peminjaman tidak ditemukan.', 404);
      }

      if (!['approved', 'rejected', 'active', 'cancelled'].includes(status)) {
        return errorResponse(res, 'Status tidak valid.', 400);
      }

      const asset = await AssetModel.findById(loan.asset_id);

      // If transitioning to approved/active, check and update asset availability
      if (status === 'approved' || status === 'active') {
        if (loan.status === 'pending') {
          const newAvailable = Math.max(0, asset.available_quantity - loan.quantity_borrowed);
          await AssetModel.update(asset.id, {
            available_quantity: newAvailable,
            availability_status: newAvailable === 0 ? 'dipinjam' : asset.availability_status
          });
        }
      } else if (status === 'rejected' || status === 'cancelled') {
        // If it was previously approved/active, restore stock
        if (loan.status === 'approved' || loan.status === 'active') {
          const newAvailable = asset.available_quantity + loan.quantity_borrowed;
          await AssetModel.update(asset.id, {
            available_quantity: newAvailable,
            availability_status: 'tersedia'
          });
        }
      }

      await LoanModel.updateStatus(req.params.id, {
        status,
        approved_by: req.user.id,
        rejection_reason,
        notes
      });

      const updated = await LoanModel.findById(req.params.id);
      return successResponse(res, `Status peminjaman berhasil diubah menjadi: ${status}.`, updated);
    } catch (err) {
      console.error('Loan updateStatus error:', err);
      return errorResponse(res, 'Gagal memperbarui status peminjaman.', 500);
    }
  }
};
