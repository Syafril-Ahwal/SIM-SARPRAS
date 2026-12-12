import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench, PlusCircle, CheckCircle, Clock, AlertTriangle, Calendar } from 'lucide-react';
import { maintenanceService, assetService } from '../services/sarprasService';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { ActionReceiptBanner } from '../components/common/ActionReceiptBanner';
import { formatRupiah, formatDate, formatDateTime, formatRelativeTime } from '../utils/formatters';

export const Maintenance = () => {
  const [records, setRecords] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { success, error: toastError } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    asset_id: '',
    issue_description: '',
    maintenance_type: 'perbaikan_ringan',
    cost: '',
    technician_name: '',
    notes: '',
  });

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await maintenanceService.getAll();
      if (res.success && res.data) {
        setRecords(res.data);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat catatan pemeliharaan.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAssets = async () => {
    try {
      const res = await assetService.getAll();
      if (res.success && res.data) {
        setAssets(res.data.assets || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchRecords();
    fetchAssets();
  }, []);

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!formData.asset_id || !formData.issue_description) {
      toastError('Pilih aset dan jelaskan kendala yang dialami.');
      return;
    }

    setActionLoading(true);
    try {
      const res = await maintenanceService.create(formData);
      const created = res?.data;
      success('Tiket pemeliharaan berhasil dibuka.');
      setReceipt({
        id: created?.id || Date.now(),
        badge: 'Tiket Pemeliharaan Dibuka',
        code: created?.ticket_code,
        title: `${created?.asset_name || 'Aset'} — ${formData.maintenance_type.replace('_', ' ')}`,
        subtitle: formData.issue_description,
        dates: [
          { label: 'Dilaporkan', value: formatDateTime(created?.created_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setIsModalOpen(false);
      setFormData({
        asset_id: '',
        issue_description: '',
        maintenance_type: 'perbaikan_ringan',
        cost: '',
        technician_name: '',
        notes: '',
      });
      fetchRecords();
    } catch (err) {
      toastError(err.message || 'Gagal membuat tiket perbaikan.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    setActionLoading(true);
    try {
      const res = await maintenanceService.update(id, { status });
      const updated = res?.data;
      success(`Status pemeliharaan diubah ke ${status}.`);
      setReceipt({
        id: updated?.id || id,
        badge: status === 'selesai' ? 'Perbaikan Selesai' : 'Perbaikan Dimulai',
        code: updated?.ticket_code,
        title: `${updated?.asset_name || 'Aset'}`,
        subtitle: `Teknisi: ${updated?.technician_name || 'Internal Kampus'}`,
        dates: [
          ...(updated?.start_date ? [{ label: 'Tgl Mulai', value: formatDate(updated.start_date), icon: 'calendar' }] : []),
          ...(updated?.completion_date ? [{ label: 'Tgl Selesai', value: formatDate(updated.completion_date), icon: 'calendar' }] : []),
          { label: 'Diperbarui', value: formatDateTime(updated?.updated_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setSelectedRecord(null);
      fetchRecords();
    } catch (err) {
      toastError(err.message || 'Gagal memperbarui status.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Pemeliharaan, Servis & Perbaikan Aset
          </h3>
          <p className="text-xs text-slate-500">
            Pelacakan status perbaikan sarana rusak dan perawatan fasilitas terjadwal
          </p>
        </div>

        <Button
          variant="primary"
          icon={PlusCircle}
          onClick={() => setIsModalOpen(true)}
        >
          Buka Tiket Perbaikan
        </Button>
      </div>

      {/* Receipt Output Banner */}
      <ActionReceiptBanner receipt={receipt} onClose={() => setReceipt(null)} />

      <div className="ios-glass-card rounded-[28px] border border-white/80 shadow-ios-card overflow-hidden">
        {loading ? (
          <div className="p-14 text-center text-slate-400 text-xs font-semibold animate-pulse">
            Memuat catatan pemeliharaan aset...
          </div>
        ) : records.length === 0 ? (
          <div className="p-14 text-center text-slate-400 text-xs font-medium">
            Tidak ada tiket pemeliharaan aktif.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/50 backdrop-blur-md text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-white/70">
                <tr>
                  <th className="py-4 px-4.5">Kode Tiket & Aset</th>
                  <th className="py-4 px-4.5">Deskripsi Kendala</th>
                  <th className="py-4 px-4.5">Tanggal Tiket & Jadwal</th>
                  <th className="py-4 px-4.5">Tipe Pemeliharaan</th>
                  <th className="py-4 px-4.5">Teknisi & Biaya</th>
                  <th className="py-4 px-4.5">Status</th>
                  <th className="py-4 px-4.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/60">
                {records.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(index * 0.03, 0.3) }}
                    className="hover:bg-slate-50/60 transition"
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60 block w-fit mb-1">
                        {item.ticket_code}
                      </span>
                      <p className="font-bold text-slate-900 text-xs">{item.asset_name}</p>
                      <p className="text-[10px] text-slate-400">{item.asset_code}</p>
                    </td>

                    <td className="py-3.5 px-4 max-w-sm text-slate-600">
                      <p className="line-clamp-2 leading-relaxed">{item.issue_description}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Dilaporkan oleh: {item.reporter_name}</p>
                    </td>

                    <td className="py-3.5 px-4 space-y-0.5 text-[11px] whitespace-nowrap">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                        <Clock className="w-3 h-3 text-brand-500 flex-shrink-0" />
                        <span>Lapor: {formatDateTime(item.created_at)}</span>
                      </div>
                      {item.start_date && (
                        <div className="flex items-center gap-1.5 text-[10px] text-amber-700">
                          <Calendar className="w-3 h-3 flex-shrink-0" />
                          <span>Mulai: {formatDate(item.start_date)}</span>
                        </div>
                      )}
                      {item.completion_date && (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                          <CheckCircle className="w-3 h-3 flex-shrink-0" />
                          <span>Selesai: {formatDate(item.completion_date)}</span>
                        </div>
                      )}
                      {!item.start_date && !item.completion_date && item.created_at && (
                        <span className="text-[10px] text-slate-400 block pl-4.5">
                          {formatRelativeTime(item.created_at)}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 capitalize font-semibold text-slate-700">
                      {item.maintenance_type.replace('_', ' ')}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{item.technician_name || 'Internal Kampus'}</p>
                      <p className="text-[11px] font-bold text-slate-900">{formatRupiah(item.cost)}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {item.status !== 'selesai' && (
                        <div className="flex items-center justify-end gap-1.5">
                          {item.status === 'antrean' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleUpdateStatus(item.id, 'proses')}
                              className="!text-xs !py-1"
                            >
                              Mulai Pengerjaan
                            </Button>
                          )}
                          {item.status === 'proses' && (
                            <Button
                              size="sm"
                              variant="success"
                              onClick={() => handleUpdateStatus(item.id, 'selesai')}
                              className="!text-xs !py-1"
                            >
                              Tandai Selesai
                            </Button>
                          )}
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Ticket Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Buka Tiket Perbaikan Aset"
        subtitle="Laporkan kendala kerusakan atau jadwal servis rutin"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateTicket} className="space-y-4">
          <div>
            <Select
              label="Pilih Aset yang Mengalami Kendala"
              id="asset_id"
              value={formData.asset_id}
              onChange={(e) => setFormData({ ...formData, asset_id: e.target.value })}
              required
              options={assets.map((a) => ({
                value: a.id,
                label: `${a.name} (${a.asset_code})`,
              }))}
            />
          </div>

          <div>
            <Select
              label="Jenis Pemeliharaan"
              id="maintenance_type"
              value={formData.maintenance_type}
              onChange={(e) => setFormData({ ...formData, maintenance_type: e.target.value })}
              options={[
                { value: 'rutin', label: 'Perawatan Berkala / Rutin' },
                { value: 'perbaikan_ringan', label: 'Perbaikan Ringan' },
                { value: 'perbaikan_berat', label: 'Perbaikan Berat / Komponen Pengganti' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Rincian Kendala / Kerusakan <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              value={formData.issue_description}
              onChange={(e) => setFormData({ ...formData, issue_description: e.target.value })}
              required
              placeholder="Jelaskan secara mendalam gejala kerusakan fisik atau error sistem..."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
            />
          </div>

          <div>
            <Input
              label="Teknisi / Vendor (Opsional)"
              id="technician_name"
              value={formData.technician_name}
              onChange={(e) => setFormData({ ...formData, technician_name: e.target.value })}
              placeholder="Contoh: PT. Servis Komputer Mandiri"
            />
          </div>

          <div>
            <Input
              type="number"
              label="Perkiraan Biaya (Rp)"
              id="cost"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              placeholder="0"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Batal</Button>
            <Button type="submit" variant="primary" loading={actionLoading}>Buka Tiket</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
