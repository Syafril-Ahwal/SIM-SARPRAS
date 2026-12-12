import { ReturnModel } from '../models/returnModel.js';
import { LoanModel } from '../models/loanModel.js';
import { AssetModel } from '../models/assetModel.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const ReturnController = {
  async getAll(req, res) {
    try {
      const returns = await ReturnModel.getAll();
      return successResponse(res, 'Daftar riwayat pengembalian berhasil dimuat.', returns);
    } catch (err) {
      console.error('Return getAll error:', err);
      return errorResponse(res, 'Gagal mengambil data pengembalian.', 500);
    }
  },

  async processReturn(req, res) {
    try {
      const {
        loan_id,
        return_date,
        condition_on_return = 'baik',
        fine_amount = 0,
        inspection_notes
      } = req.body;

      if (!loan_id) {
        return errorResponse(res, 'ID Peminjaman wajib disertakan.', 400);
      }

      const loan = await LoanModel.findById(loan_id);
      if (!loan) {
        return errorResponse(res, 'Data peminjaman tidak ditemukan.', 404);
      }

      if (loan.status === 'returned') {
        return errorResponse(res, 'Aset untuk transaksi peminjaman ini sudah pernah dikembalikan.', 400);
      }

      const returnDateActual = return_date || new Date().toISOString().slice(0, 19).replace('T', ' ');

      // Insert Return record
      const returnId = await ReturnModel.create({
        loan_id: Number(loan_id),
        return_date: returnDateActual,
        condition_on_return,
        fine_amount: Number(fine_amount) || 0,
        verified_by: req.user.id,
        inspection_notes: inspection_notes || 'Pemeriksaan pengembalian selesai.'
      });

      // Update Loan record status
      await LoanModel.markReturned(loan_id, returnDateActual);

      // Restore asset available quantity and update condition status if damaged
      const asset = await AssetModel.findById(loan.asset_id);
      if (asset) {
        const newAvailable = Math.min(asset.quantity, asset.available_quantity + loan.quantity_borrowed);
        const updateData = {
          available_quantity: newAvailable,
          availability_status: 'tersedia'
        };

        if (condition_on_return === 'rusak_ringan' || condition_on_return === 'rusak_berat') {
          updateData.condition_status = condition_on_return;
        }

        await AssetModel.update(asset.id, updateData);
      }

      return successResponse(res, 'Pengembalian sarana/prasarana berhasil diproses & diverifikasi.', {
        returnId,
        loan_id: Number(loan_id),
        loan_code: loan.loan_code,
        asset_name: loan.asset_name,
        borrower_name: loan.borrower_name,
        borrow_date: loan.borrow_date,
        expected_return_date: loan.expected_return_date,
        return_date: returnDateActual,
        condition_on_return,
        fine_amount: Number(fine_amount) || 0
      }, 201);
    } catch (err) {
      console.error('ProcessReturn error:', err);
      return errorResponse(res, 'Gagal memproses pengembalian aset.', 500);
    }
  }
};
