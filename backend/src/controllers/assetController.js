import { AssetModel } from '../models/assetModel.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { matchAssetImageUrl } from '../utils/assetImageMatcher.js';

export const AssetController = {
  async getAll(req, res) {
    try {
      const { search, category_id, location_id, condition_status, availability_status, asset_type, limit = 100, page = 1 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      const assets = await AssetModel.getAll({
        search,
        category_id: category_id ? Number(category_id) : undefined,
        location_id: location_id ? Number(location_id) : undefined,
        condition_status,
        availability_status,
        asset_type,
        limit: Number(limit),
        offset
      });

      const total = await AssetModel.countAll({
        search,
        category_id: category_id ? Number(category_id) : undefined,
        location_id: location_id ? Number(location_id) : undefined,
        condition_status,
        availability_status,
        asset_type
      });

      return successResponse(res, 'Daftar sarana & prasarana berhasil dimuat.', {
        assets,
        pagination: {
          total,
          page: Number(page),
          limit: Number(limit),
          total_pages: Math.ceil(total / Number(limit))
        }
      });
    } catch (err) {
      console.error('Asset getAll error:', err);
      return errorResponse(res, 'Gagal mengambil data aset.', 500);
    }
  },

  async getById(req, res) {
    try {
      const asset = await AssetModel.findById(req.params.id);
      if (!asset) {
        return errorResponse(res, 'Aset tidak ditemukan.', 404);
      }
      return successResponse(res, 'Detail aset berhasil dimuat.', asset);
    } catch (err) {
      return errorResponse(res, 'Gagal mengambil detail aset.', 500);
    }
  },

  async create(req, res) {
    try {
      const {
        name,
        category_id,
        location_id,
        asset_type = 'sarana',
        condition_status = 'baik',
        availability_status = 'tersedia',
        quantity = 1,
        unit = 'Unit',
        price = 0,
        acquisition_date,
        brand,
        specification,
        image_url
      } = req.body;

      if (!name || !category_id || !location_id) {
        return errorResponse(res, 'Nama aset, kategori, dan lokasi wajib diisi.', 400);
      }

      // Auto generate asset code if not provided
      const prefix = asset_type === 'prasarana' ? 'AST-PRS' : 'AST-SAR';
      const randomNum = Math.floor(100 + Math.random() * 900);
      const asset_code = req.body.asset_code || `${prefix}-${Date.now().toString().slice(-4)}${randomNum}`;

      const resolvedImageUrl = (image_url && image_url.trim())
        ? image_url.trim()
        : matchAssetImageUrl({ name, asset_type, category_id });

      const insertId = await AssetModel.create({
        asset_code,
        name,
        category_id: Number(category_id),
        location_id: Number(location_id),
        asset_type,
        condition_status,
        availability_status,
        quantity: Number(quantity),
        available_quantity: Number(quantity),
        unit,
        price: Number(price),
        acquisition_date: acquisition_date || new Date().toISOString().split('T')[0],
        brand,
        specification,
        image_url: resolvedImageUrl,
        qr_code: `QR-${asset_code}`
      });

      const newAsset = await AssetModel.findById(insertId);
      return successResponse(res, 'Aset baru berhasil ditambahkan.', newAsset, 201);
    } catch (err) {
      console.error('Asset create error:', err);
      return errorResponse(res, 'Gagal menambahkan aset baru.', 500);
    }
  },

  async update(req, res) {
    try {
      const asset = await AssetModel.findById(req.params.id);
      if (!asset) {
        return errorResponse(res, 'Aset tidak ditemukan.', 404);
      }

      const updatePayload = { ...req.body };
      if (updatePayload.image_url !== undefined && !String(updatePayload.image_url).trim()) {
        updatePayload.image_url = matchAssetImageUrl({
          name: updatePayload.name || asset.name,
          asset_type: updatePayload.asset_type || asset.asset_type,
          category_id: updatePayload.category_id || asset.category_id,
        });
      }

      await AssetModel.update(req.params.id, updatePayload);
      const updatedAsset = await AssetModel.findById(req.params.id);
      return successResponse(res, 'Data aset berhasil diperbarui.', updatedAsset);
    } catch (err) {
      console.error('Asset update error:', err);
      return errorResponse(res, 'Gagal memperbarui data aset.', 500);
    }
  },

  async delete(req, res) {
    try {
      const asset = await AssetModel.findById(req.params.id);
      if (!asset) {
        return errorResponse(res, 'Aset tidak ditemukan.', 404);
      }

      await AssetModel.delete(req.params.id);
      return successResponse(res, 'Aset berhasil dihapus dari inventaris.');
    } catch (err) {
      console.error('Asset delete error:', err);
      return errorResponse(res, 'Gagal menghapus aset. Pastikan tidak ada transaksi aktif yang terkait.', 500);
    }
  },

  async getMetadata(req, res) {
    try {
      const categories = await AssetModel.getCategories();
      const locations = await AssetModel.getLocations();
      return successResponse(res, 'Data master kategori dan lokasi berhasil dimuat.', {
        categories,
        locations
      });
    } catch (err) {
      return errorResponse(res, 'Gagal mengambil metadata master.', 500);
    }
  }
};
