import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PlusCircle,
  Eye,
  Edit2,
  Trash2,
  Send,
  MapPin,
  Tag,
  Building,
  CheckCircle2,
  Calendar,
  Clock,
} from 'lucide-react';
import { assetService, loanService } from '../services/sarprasService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { StatusBadge, ConditionBadge } from '../components/common/Badge';
import { AssetFilter } from '../components/assets/AssetFilter';
import { AssetDetailModal } from '../components/assets/AssetDetailModal';
import { AssetFormModal } from '../components/assets/AssetFormModal';
import { AssetThumbnail } from '../components/assets/AssetThumbnail';
import { LoanRequestModal } from '../components/loans/LoanRequestModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { ActionReceiptBanner } from '../components/common/ActionReceiptBanner';
import { formatRupiah, formatDate, formatDateTime, formatRelativeTime } from '../utils/formatters';

export const Assets = () => {
  const { user } = useAuth();
  const { success, error: toastError } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');

  // Modals
  const [detailAsset, setDetailAsset] = useState(null);
  const [editingAsset, setEditingAsset] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [borrowAsset, setBorrowAsset] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);

  const fetchAssets = async () => {
    try {
      setLoading(true);
      const res = await assetService.getAll({
        search,
        category_id: selectedCategory,
        location_id: selectedLocation,
        condition_status: selectedCondition,
        asset_type: selectedType,
      });
      if (res.success && res.data) {
        setAssets(res.data.assets || []);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat daftar sarana dan prasarana.');
    } finally {
      setLoading(false);
    }
  };

  const fetchMetadata = async () => {
    try {
      const res = await assetService.getMetadata();
      if (res.success && res.data) {
        setCategories(res.data.categories || []);
        setLocations(res.data.locations || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMetadata();
  }, []);

  useEffect(() => {
    const paramType = searchParams.get('type') || '';
    setSelectedType(paramType);
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAssets();
    }, 250);
    return () => clearTimeout(timer);
  }, [search, selectedCategory, selectedLocation, selectedCondition, selectedType]);

  const handleTypeChange = (val) => {
    setSelectedType(val);
    if (val) {
      setSearchParams({ type: val });
    } else {
      setSearchParams({});
    }
  };

  const handleResetFilter = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedLocation('');
    setSelectedCondition('');
    setSelectedType('');
    setSearchParams({});
  };

  const handleSaveAsset = async (formData) => {
    setActionLoading(true);
    try {
      let res;
      if (editingAsset) {
        res = await assetService.update(editingAsset.id, formData);
        success('Data aset berhasil diperbarui.');
      } else {
        res = await assetService.create(formData);
        success('Aset baru berhasil ditambahkan.');
      }
      const saved = res?.data;
      if (saved?.id) {
        setHighlightedId(saved.id);
        setTimeout(() => setHighlightedId(null), 6000);
      }
      setReceipt({
        id: saved?.id || Date.now(),
        badge: editingAsset ? 'Data Aset Diperbarui' : 'Barang Masuk Berhasil Dicatat',
        code: saved?.asset_code || formData.asset_code,
        title: `${saved?.name || formData.name} (${saved?.quantity || formData.quantity} ${saved?.unit || formData.unit})`,
        subtitle: `${saved?.category_name || ''} • ${saved?.location_name || ''}`,
        dates: [
          { label: 'Tgl Masuk / Pengadaan', value: formatDate(saved?.acquisition_date || formData.acquisition_date), icon: 'calendar' },
          {
            label: editingAsset ? 'Diperbarui' : 'Dicatat Sistem',
            value: formatDateTime(editingAsset ? (saved?.updated_at || new Date()) : (saved?.created_at || new Date())),
            icon: 'clock',
            highlight: true,
          },
        ],
      });
      setIsFormOpen(false);
      setEditingAsset(null);
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal menyimpan aset.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteAsset = async () => {
    if (!deletingId) return;
    setActionLoading(true);
    try {
      await assetService.delete(deletingId);
      success('Aset berhasil dihapus dari inventaris.');
      setDeletingId(null);
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal menghapus aset.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateLoan = async (loanData) => {
    setActionLoading(true);
    try {
      const res = await loanService.create(loanData);
      const created = res?.data;
      success('Pengajuan peminjaman berhasil dikirim.');
      setReceipt({
        id: created?.id || Date.now(),
        badge: created?.status === 'approved' ? 'Peminjaman Disetujui Otomatis' : 'Pengajuan Peminjaman Terkirim',
        code: created?.loan_code,
        title: `${created?.asset_name || borrowAsset?.name || 'Aset'} (${created?.quantity_borrowed || loanData.quantity_borrowed} ${created?.asset_unit || 'Unit'})`,
        subtitle: `Keperluan: ${created?.purpose || loanData.purpose}`,
        dates: [
          { label: 'Tgl Mulai Pinjam', value: formatDateTime(created?.borrow_date || loanData.borrow_date), icon: 'calendar' },
          { label: 'Rencana Kembali', value: formatDateTime(created?.expected_return_date || loanData.expected_return_date), icon: 'calendar' },
          { label: 'Waktu Pengajuan', value: formatDateTime(created?.created_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setBorrowAsset(null);
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal mengajukan peminjaman.');
    } finally {
      setActionLoading(false);
    }
  };

  const canManage = user?.role === 'admin' || user?.role === 'staff';
  const isAdmin = user?.role === 'admin';

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Daftar Sarana & Prasarana
          </h3>
          <p className="text-xs text-slate-500">
            Total {assets.length} item terdaftar dalam database inventaris
          </p>
        </div>

        {canManage && (
          <Button
            variant="primary"
            icon={PlusCircle}
            onClick={() => {
              setEditingAsset(null);
              setIsFormOpen(true);
            }}
          >
            Tambah Aset Baru
          </Button>
        )}
      </div>

      {/* Receipt Output Banner */}
      <ActionReceiptBanner receipt={receipt} onClose={() => setReceipt(null)} />

      {/* Filter Component */}
      <AssetFilter
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedCondition={selectedCondition}
        setSelectedCondition={setSelectedCondition}
        selectedType={selectedType}
        setSelectedType={handleTypeChange}
        categories={categories}
        locations={locations}
        onReset={handleResetFilter}
      />

      {/* Asset Table & Card View */}
      <div className="ios-glass-card rounded-[28px] border border-white/80 shadow-ios-card overflow-hidden">
        {loading ? (
          <div className="p-14 text-center text-slate-400 text-xs font-semibold animate-pulse">
            Memuat data inventaris aset...
          </div>
        ) : assets.length === 0 ? (
          <div className="p-14 text-center text-slate-400 text-xs font-medium">
            Tidak ada data aset yang cocok dengan kriteria filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/50 backdrop-blur-md text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-white/70">
                <tr>
                  <th className="py-4 px-4.5">Item & Info</th>
                  <th className="py-4 px-4.5">Kategori & Lokasi</th>
                  <th className="py-4 px-4.5">Tanggal Masuk & Dicatat</th>
                  <th className="py-4 px-4.5 text-center">Stok Fisik</th>
                  <th className="py-4 px-4.5">Nilai Perolehan</th>
                  <th className="py-4 px-4.5">Status & Kondisi</th>
                  <th className="py-4 px-4.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/60">
                {assets.map((item, index) => {
                  const isHighlighted = item.id === highlightedId;
                  return (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(index * 0.025, 0.3) }}
                    className={`hover:bg-white/50 transition-all duration-150 ${
                      isHighlighted ? 'bg-emerald-50/75 ring-1 ring-inset ring-emerald-300/80' : ''
                    }`}
                  >
                    {/* Item & Code */}
                    <td className="py-3.5 px-4.5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-[18px] bg-white/70 backdrop-blur-md overflow-hidden flex-shrink-0 border border-white/90 shadow-sm">
                          <AssetThumbnail asset={item} className="w-full h-full" iconSize="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="font-bold text-slate-900 leading-snug hover:text-brand-600 cursor-pointer" onClick={() => setDetailAsset(item)}>
                              {item.name}
                            </p>
                            {isHighlighted && (
                              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold uppercase bg-emerald-500 text-white animate-pulse">
                                Baru
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-[10px] font-semibold text-brand-700 bg-brand-50 px-1.5 py-0.2 rounded border border-brand-200/60">
                              {item.asset_code}
                            </span>
                            {item.brand && (
                              <span className="text-[11px] text-slate-500 font-medium">
                                • {item.brand}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category & Location */}
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 mb-1">
                        {item.category_name}
                      </span>
                      <p className="text-slate-500 text-[11px] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span className="truncate max-w-[150px]">{item.location_name}</span>
                      </p>
                    </td>

                    {/* Dates: Acquisition & System Recorded */}
                    <td className="py-3.5 px-4 space-y-0.5 text-[11px] whitespace-nowrap">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                        <Calendar className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span>Masuk: {formatDate(item.acquisition_date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                        <Clock className="w-3 h-3 text-brand-500 flex-shrink-0" />
                        <span>Input: {formatDateTime(item.created_at)}</span>
                      </div>
                      {item.created_at && (
                        <span className="inline-block text-[9px] font-semibold text-slate-400 pl-4.5">
                          ({formatRelativeTime(item.created_at)})
                        </span>
                      )}
                    </td>

                    {/* Quantity */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="font-bold text-slate-900">
                          {item.available_quantity} / {item.quantity}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {item.unit}
                        </span>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {formatRupiah(item.price)}
                    </td>

                    {/* Status & Condition */}
                    <td className="py-3.5 px-4 space-y-1">
                      <div>
                        <StatusBadge status={item.availability_status} />
                      </div>
                      <div>
                        <ConditionBadge condition={item.condition_status} />
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setDetailAsset(item)}
                          title="Lihat Rincian"
                          className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-lg transition"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Quick Borrow Button */}
                        {item.available_quantity > 0 && item.availability_status === 'tersedia' && (
                          <button
                            onClick={() => setBorrowAsset(item)}
                            title="Ajukan Peminjaman"
                            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        )}

                        {canManage && (
                          <button
                            onClick={() => {
                              setEditingAsset(item);
                              setIsFormOpen(true);
                            }}
                            title="Edit Data"
                            className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-lg transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            onClick={() => setDeletingId(item.id)}
                            title="Hapus Aset"
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Asset Detail Modal */}
      <AssetDetailModal
        isOpen={!!detailAsset}
        onClose={() => setDetailAsset(null)}
        asset={detailAsset}
        onBorrowRequest={(asset) => setBorrowAsset(asset)}
      />

      {/* Form Modal (Add / Edit) */}
      <AssetFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingAsset(null);
        }}
        onSubmit={handleSaveAsset}
        initialData={editingAsset}
        categories={categories}
        locations={locations}
        loading={actionLoading}
      />

      {/* Borrow Request Modal */}
      <LoanRequestModal
        isOpen={!!borrowAsset}
        onClose={() => setBorrowAsset(null)}
        onSubmit={handleCreateLoan}
        assets={assets}
        preselectedAsset={borrowAsset}
        loading={actionLoading}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteAsset}
        title="Hapus Aset dari Inventaris"
        message="Aset ini akan dihapus secara permanen. Pastikan tidak ada transaksi peminjaman aktif yang terikat dengan aset ini."
        confirmText="Hapus Aset"
        variant="danger"
        loading={actionLoading}
      />
    </div>
  );
};
