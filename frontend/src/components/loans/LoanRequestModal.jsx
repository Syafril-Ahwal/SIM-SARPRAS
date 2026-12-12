import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

export const LoanRequestModal = ({
  isOpen,
  onClose,
  onSubmit,
  assets = [],
  preselectedAsset = null,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    asset_id: '',
    quantity_borrowed: 1,
    borrow_date: '',
    expected_return_date: '',
    purpose: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 16);
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 16);

    setFormData({
      asset_id: preselectedAsset ? preselectedAsset.id : (assets[0]?.id || ''),
      quantity_borrowed: 1,
      borrow_date: today,
      expected_return_date: tomorrow,
      purpose: '',
      notes: '',
    });
    setErrors({});
  }, [isOpen, preselectedAsset, assets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.asset_id) errs.asset_id = 'Pilih sarana/prasarana yang akan dipinjam';
    if (!formData.borrow_date) errs.borrow_date = 'Pilih tanggal & waktu mulai pinjam';
    if (!formData.expected_return_date) errs.expected_return_date = 'Pilih tanggal rencana kembali';
    if (!formData.purpose.trim()) errs.purpose = 'Keperluan peminjaman wajib dicantumkan';
    if (formData.quantity_borrowed < 1) errs.quantity_borrowed = 'Jumlah pinjam minimal 1';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  const selectedAssetObj = assets.find((a) => a.id == formData.asset_id) || preselectedAsset;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Form Pengajuan Peminjaman Aset"
      subtitle="Isi rincian permohonan penggunaan sarana dan prasarana"
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Asset Selector */}
        <div>
          <Select
            label="Sarana / Prasarana yang Dipinjam"
            id="asset_id"
            name="asset_id"
            required
            value={formData.asset_id}
            onChange={handleChange}
            error={errors.asset_id}
            options={assets
              .filter((a) => a.availability_status === 'tersedia')
              .map((a) => ({
                value: a.id,
                label: `${a.name} (Tersedia: ${a.available_quantity} ${a.unit})`,
              }))}
          />
          {selectedAssetObj && (
            <p className="mt-1 text-[11px] text-slate-500">
              Lokasi Aset: <span className="font-semibold text-slate-700">{selectedAssetObj.location_name}</span> | Kode: {selectedAssetObj.asset_code}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div>
          <Input
            type="number"
            min="1"
            max={selectedAssetObj?.available_quantity || 1}
            label="Jumlah yang Dipinjam"
            id="quantity_borrowed"
            name="quantity_borrowed"
            required
            value={formData.quantity_borrowed}
            onChange={handleChange}
            error={errors.quantity_borrowed}
          />
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <Input
              type="datetime-local"
              label="Tanggal Mulai Pinjam"
              id="borrow_date"
              name="borrow_date"
              required
              value={formData.borrow_date}
              onChange={handleChange}
              error={errors.borrow_date}
            />
          </div>

          <div>
            <Input
              type="datetime-local"
              label="Estimasi Pengembalian"
              id="expected_return_date"
              name="expected_return_date"
              required
              value={formData.expected_return_date}
              onChange={handleChange}
              error={errors.expected_return_date}
            />
          </div>
        </div>

        {/* Purpose */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Keperluan / Agenda Peminjaman <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={2}
            name="purpose"
            required
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Contoh: Praktikum Pemrograman Komputer, Dokumentasi Acara Dies Natalis, dll."
            className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
          />
          {errors.purpose && <p className="mt-1 text-xs text-rose-500">{errors.purpose}</p>}
        </div>

        {/* Additional Notes */}
        <div>
          <Input
            label="Catatan Tambahan (Opsional)"
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Kebutuhan kabel HDMI ekstra, perpanjangan masa pinjam, dsb."
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Kirim Pengajuan
          </Button>
        </div>
      </form>
    </Modal>
  );
};
