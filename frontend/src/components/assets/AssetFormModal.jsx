import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';
import { AssetThumbnail } from './AssetThumbnail';

export const AssetFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  categories = [],
  locations = [],
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    asset_code: '',
    category_id: '',
    location_id: '',
    asset_type: 'sarana',
    condition_status: 'baik',
    availability_status: 'tersedia',
    quantity: 1,
    unit: 'Unit',
    price: '',
    acquisition_date: '',
    brand: '',
    specification: '',
    image_url: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        asset_code: initialData.asset_code || '',
        category_id: initialData.category_id || '',
        location_id: initialData.location_id || '',
        asset_type: initialData.asset_type || 'sarana',
        condition_status: initialData.condition_status || 'baik',
        availability_status: initialData.availability_status || 'tersedia',
        quantity: initialData.quantity || 1,
        unit: initialData.unit || 'Unit',
        price: initialData.price || '',
        acquisition_date: initialData.acquisition_date ? initialData.acquisition_date.split('T')[0] : '',
        brand: initialData.brand || '',
        specification: initialData.specification || '',
        image_url: initialData.image_url || '',
      });
    } else {
      setFormData({
        name: '',
        asset_code: '',
        category_id: categories[0]?.id || '',
        location_id: locations[0]?.id || '',
        asset_type: 'sarana',
        condition_status: 'baik',
        availability_status: 'tersedia',
        quantity: 1,
        unit: 'Unit',
        price: '',
        acquisition_date: new Date().toISOString().split('T')[0],
        brand: '',
        specification: '',
        image_url: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen, categories, locations]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Nama aset wajib diisi';
    if (!formData.category_id) errs.category_id = 'Pilih kategori inventaris';
    if (!formData.location_id) errs.location_id = 'Pilih ruangan / lokasi';
    if (formData.quantity < 1) errs.quantity = 'Jumlah unit minimal 1';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Perbarui Data Aset' : 'Tambah Sarana & Prasarana Baru'}
      subtitle="Pastikan data spesifikasi dan nomor inventaris terisi akurat"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Nama Sarana / Prasarana"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Contoh: Proyektor Epson EB-2250U 5000 Lumens"
            />
          </div>

          <div>
            <Input
              label="Kode Inventaris (Opsional)"
              id="asset_code"
              name="asset_code"
              value={formData.asset_code}
              onChange={handleChange}
              placeholder="Auto-generate jika kosong"
            />
          </div>

          <div>
            <Input
              label="Merk / Brand"
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="Contoh: Epson, ASUS, Toyota"
            />
          </div>

          <div>
            <Select
              label="Kategori"
              id="category_id"
              name="category_id"
              required
              value={formData.category_id}
              onChange={handleChange}
              error={errors.category_id}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
            />
          </div>

          <div>
            <Select
              label="Lokasi / Ruangan"
              id="location_id"
              name="location_id"
              required
              value={formData.location_id}
              onChange={handleChange}
              error={errors.location_id}
              options={locations.map((l) => ({ value: l.id, label: `${l.name} (${l.building})` }))}
            />
          </div>

          <div>
            <Select
              label="Tipe Aset"
              id="asset_type"
              name="asset_type"
              value={formData.asset_type}
              onChange={handleChange}
              options={[
                { value: 'sarana', label: 'Sarana (Barang / Peralatan Bergerak)' },
                { value: 'prasarana', label: 'Prasarana (Ruangan / Fasilitas Bangunan)' },
              ]}
            />
          </div>

          <div>
            <Select
              label="Kondisi Fisik"
              id="condition_status"
              name="condition_status"
              value={formData.condition_status}
              onChange={handleChange}
              options={[
                { value: 'baik', label: 'Kondisi Baik' },
                { value: 'rusak_ringan', label: 'Rusak Ringan' },
                { value: 'rusak_berat', label: 'Rusak Berat' },
              ]}
            />
          </div>

          <div>
            <Input
              type="number"
              min="1"
              label="Jumlah (Kuantitas)"
              id="quantity"
              name="quantity"
              required
              value={formData.quantity}
              onChange={handleChange}
              error={errors.quantity}
            />
          </div>

          <div>
            <Input
              label="Satuan Unit"
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              placeholder="Unit, Pcs, Set, Ruang"
            />
          </div>

          <div>
            <Input
              type="number"
              label="Harga / Nilai Perolehan (Rp)"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0"
            />
          </div>

          <div>
            <Input
              type="date"
              label="Tanggal Pengadaan"
              id="acquisition_date"
              name="acquisition_date"
              value={formData.acquisition_date}
              onChange={handleChange}
            />
          </div>

          <div className="sm:col-span-2 flex items-end gap-3">
            <div className="flex-1">
              <Input
                label="URL Gambar Aset (Opsional — otomatis sesuai nama barang jika kosong)"
                id="image_url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="Kosongkan untuk pilih gambar otomatis sesuai nama barang"
              />
            </div>
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 shadow-xs" title="Preview gambar barang">
              <AssetThumbnail asset={formData} className="w-full h-full" iconSize="w-5 h-5" />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Deskripsi & Spesifikasi Teknis
            </label>
            <textarea
              rows={3}
              name="specification"
              value={formData.specification}
              onChange={handleChange}
              placeholder="Spesifikasi prosesor, port koneksi, dimensi, daya listrik, dll."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            {initialData ? 'Simpan Perubahan' : 'Tambahkan Aset'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
