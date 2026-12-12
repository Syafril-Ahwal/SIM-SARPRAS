import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarClock,
  PlusCircle,
  CheckCircle,
  XCircle,
  RotateCcw,
  Search,
  User,
  Clock,
  FileText,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { loanService, assetService, returnService } from '../services/sarprasService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { Select } from '../components/common/Select';
import { Input } from '../components/common/Input';
import { LoanRequestModal } from '../components/loans/LoanRequestModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { ActionReceiptBanner } from '../components/common/ActionReceiptBanner';
import { formatDateTime, formatRelativeTime } from '../utils/formatters';

export const Loans = () => {
  const { user } = useAuth();
  const { success, error: toastError } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loans, setLoans] = useState([]);
  const [availableAssets, setAvailableAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');
  const [search, setSearch] = useState('');

  // Modals
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [approvingId, setApprovingId] = useState(null);
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [returnLoan, setReturnLoan] = useState(null);
  const [returnCondition, setReturnCondition] = useState('baik');
  const [returnNotes, setReturnNotes] = useState('');
  const [fineAmount, setFineAmount] = useState(0);
  const [actionLoading, setActionLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);

  const fetchLoans = async () => {
    try {
      setLoading(true);
      const res = await loanService.getAll({ status: statusFilter, search });
      if (res.success && res.data) {
        setLoans(res.data);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat data peminjaman.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAssets = async () => {
    try {
      const res = await assetService.getAll({ availability_status: 'tersedia' });
      if (res.success && res.data) {
        setAvailableAssets(res.data.assets || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    const paramStatus = searchParams.get('status') || '';
    setStatusFilter(paramStatus);
  }, [searchParams]);

  useEffect(() => {
    fetchLoans();
  }, [statusFilter]);

  useEffect(() => {
    fetchAssets();
  }, []);

  const highlightLoan = (id) => {
    if (!id) return;
    setHighlightedId(id);
    setTimeout(() => setHighlightedId(null), 6000);
  };

  const handleCreateLoan = async (loanData) => {
    setActionLoading(true);
    try {
      const res = await loanService.create(loanData);
      const created = res?.data;
      success('Permohonan peminjaman berhasil dikirim!');
      highlightLoan(created?.id);
      setReceipt({
        id: created?.id || Date.now(),
        badge: created?.status === 'approved' ? 'Peminjaman Disetujui Otomatis' : 'Pengajuan Peminjaman Terkirim',
        code: created?.loan_code,
        title: `${created?.asset_name || 'Aset Dipinjam'} (${created?.quantity_borrowed || loanData.quantity_borrowed} ${created?.asset_unit || 'Unit'})`,
        subtitle: `Peminjam: ${created?.borrower_name || user?.full_name || '-'} • Keperluan: ${created?.purpose || loanData.purpose}`,
        dates: [
          { label: 'Tgl Mulai Pinjam', value: formatDateTime(created?.borrow_date || loanData.borrow_date), icon: 'calendar' },
          { label: 'Rencana Kembali', value: formatDateTime(created?.expected_return_date || loanData.expected_return_date), icon: 'calendar' },
          { label: 'Waktu Pengajuan', value: formatDateTime(created?.created_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setIsRequestModalOpen(false);
      fetchLoans();
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal mengajukan peminjaman.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!approvingId) return;
    setActionLoading(true);
    try {
      const res = await loanService.updateStatus(approvingId, { status: 'approved' });
      const updated = res?.data;
      success('Peminjaman telah disetujui.');
      highlightLoan(approvingId);
      setReceipt({
        id: updated?.id || approvingId,
        badge: 'Peminjaman Disetujui',
        code: updated?.loan_code,
        title: `${updated?.asset_name || 'Aset'} — Dipinjam oleh ${updated?.borrower_name || '-'}`,
        subtitle: `Disetujui oleh: ${updated?.approver_name || user?.full_name || 'Admin'}`,
        dates: [
          { label: 'Tgl Pinjam', value: formatDateTime(updated?.borrow_date), icon: 'calendar' },
          { label: 'Batas Kembali', value: formatDateTime(updated?.expected_return_date), icon: 'calendar' },
          { label: 'Waktu Persetujuan', value: formatDateTime(updated?.updated_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setApprovingId(null);
      fetchLoans();
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal menyetujui peminjaman.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectingId) return;
    setActionLoading(true);
    try {
      const res = await loanService.updateStatus(rejectingId, {
        status: 'rejected',
        rejection_reason: rejectionReason || 'Tidak memenuhi kualifikasi persetujuan.',
      });
      const updated = res?.data;
      success('Peminjaman telah ditolak.');
      highlightLoan(rejectingId);
      setReceipt({
        id: updated?.id || rejectingId,
        badge: 'Permohonan Ditolak',
        code: updated?.loan_code,
        title: `${updated?.asset_name || 'Aset'} — ${updated?.borrower_name || '-'}`,
        subtitle: `Alasan: ${rejectionReason || 'Tidak memenuhi kualifikasi persetujuan.'}`,
        dates: [
          { label: 'Waktu Penolakan', value: formatDateTime(updated?.updated_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setRejectingId(null);
      setRejectionReason('');
      fetchLoans();
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal menolak permohonan.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleProcessReturn = async (e) => {
    e.preventDefault();
    if (!returnLoan) return;
    setActionLoading(true);
    try {
      const res = await returnService.processReturn({
        loan_id: returnLoan.id,
        condition_on_return: returnCondition,
        fine_amount: Number(fineAmount) || 0,
        inspection_notes: returnNotes,
      });
      const ret = res?.data;
      success('Aset berhasil diverifikasi dan dikembalikan ke stok.');
      highlightLoan(returnLoan.id);
      setReceipt({
        id: returnLoan.id,
        badge: 'Pengembalian Berhasil Diverifikasi',
        code: returnLoan.loan_code,
        title: `${returnLoan.asset_name} (${returnLoan.quantity_borrowed} ${returnLoan.asset_unit || 'Unit'})`,
        subtitle: `Dikembalikan oleh ${returnLoan.borrower_name} • Kondisi: ${returnCondition.replace('_', ' ')}`,
        dates: [
          { label: 'Tgl Pinjam', value: formatDateTime(returnLoan.borrow_date), icon: 'calendar' },
          { label: 'Batas Kembali', value: formatDateTime(returnLoan.expected_return_date), icon: 'calendar' },
          { label: 'Tgl Dikembalikan Aktual', value: formatDateTime(ret?.return_date || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setReturnLoan(null);
      fetchLoans();
      fetchAssets();
    } catch (err) {
      toastError(err.message || 'Gagal memproses pengembalian aset.');
    } finally {
      setActionLoading(false);
    }
  };

  const canApprove = user?.role === 'admin' || user?.role === 'staff';

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Daftar & Sirkulasi Peminjaman Aset
          </h3>
          <p className="text-xs text-slate-500">
            Kelola izin peminjaman sarana dan fasilitas kampus secara tertib
          </p>
        </div>

        <Button
          variant="primary"
          icon={PlusCircle}
          onClick={() => setIsRequestModalOpen(true)}
        >
          Ajukan Peminjaman
        </Button>
      </div>

      {/* Receipt Output Banner */}
      <ActionReceiptBanner receipt={receipt} onClose={() => setReceipt(null)} />

      {/* iOS Segmented Control Filter Tabs */}
      <div className="bg-white/60 backdrop-blur-xl p-1.5 rounded-2xl sm:rounded-[22px] border border-white/80 shadow-xs flex flex-wrap items-center gap-1.5">
        {[
          { key: '', label: 'Semua Status' },
          { key: 'pending', label: 'Menunggu Persetujuan' },
          { key: 'approved', label: 'Disetujui' },
          { key: 'active', label: 'Sedang Dipinjam' },
          { key: 'returned', label: 'Dikembalikan' },
          { key: 'rejected', label: 'Ditolak' },
        ].map((tab) => {
          const active = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setStatusFilter(tab.key);
                if (tab.key) setSearchParams({ status: tab.key });
                else setSearchParams({});
              }}
              className={`relative px-3.5 py-1.5 rounded-xl sm:rounded-2xl text-xs font-bold transition-colors duration-200 select-none ${
                active ? 'text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="loansFilterTabPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 shadow-md shadow-brand-500/25 border border-white/20"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Loans Table */}
      <div className="ios-glass-card rounded-[28px] border border-white/80 shadow-ios-card overflow-hidden">
        {loading ? (
          <div className="p-14 text-center text-slate-400 text-xs font-semibold animate-pulse">
            Memuat transaksi peminjaman...
          </div>
        ) : loans.length === 0 ? (
          <div className="p-14 text-center text-slate-400 text-xs font-medium">
            Belum ada data peminjaman yang sesuai dengan filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/50 backdrop-blur-md text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-white/70">
                <tr>
                  <th className="py-4 px-4.5">Kode & Aset</th>
                  <th className="py-4 px-4.5">Peminjam</th>
                  <th className="py-4 px-4.5">Jadwal Pinjam & Rencana Kembali</th>
                  <th className="py-4 px-4.5">Keperluan</th>
                  <th className="py-4 px-4.5">Status</th>
                  <th className="py-3.5 px-4 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loans.map((loan, index) => {
                  const isHighlighted = loan.id === highlightedId;
                  return (
                  <motion.tr
                    key={loan.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(index * 0.025, 0.3) }}
                    className={`hover:bg-slate-50/60 transition ${
                      isHighlighted ? 'bg-emerald-50/75 ring-1 ring-inset ring-emerald-300/80' : ''
                    }`}
                  >
                    {/* Asset info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="font-mono text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200/60 block w-fit">
                          {loan.loan_code}
                        </span>
                        {isHighlighted && (
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold uppercase bg-emerald-500 text-white animate-pulse">
                            Terbaru
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-slate-900 text-xs">
                        {loan.asset_name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {loan.quantity_borrowed} {loan.asset_unit}
                      </p>
                    </td>

                    {/* Borrower */}
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">
                        {loan.borrower_name}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {loan.borrower_department}
                      </p>
                    </td>

                    {/* Schedule & Output Timestamps */}
                    <td className="py-3.5 px-4 space-y-1 text-[11px] whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                        <Clock className="w-3 h-3 text-brand-500 flex-shrink-0" />
                        <span>Mulai: {formatDateTime(loan.borrow_date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <RotateCcw className="w-3 h-3 text-amber-500 flex-shrink-0" />
                        <span>Rencana: {formatDateTime(loan.expected_return_date)}</span>
                      </div>
                      {loan.actual_return_date && (
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                          <span>Kembali: {formatDateTime(loan.actual_return_date)}</span>
                        </div>
                      )}
                      {loan.created_at && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-400">
                          <Calendar className="w-2.5 h-2.5 flex-shrink-0" />
                          <span>Diajukan: {formatDateTime(loan.created_at)} ({formatRelativeTime(loan.created_at)})</span>
                        </div>
                      )}
                    </td>

                    {/* Purpose */}
                    <td className="py-3.5 px-4 max-w-xs text-slate-600 truncate">
                      {loan.purpose}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 space-y-1">
                      <StatusBadge status={loan.status} />
                      {loan.approver_name && (
                        <p className="text-[10px] text-slate-400">
                          Oleh {loan.approver_name}
                        </p>
                      )}
                    </td>

                    {/* Action buttons */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Approval buttons for Admin/Staff */}
                        {canApprove && loan.status === 'pending' && (
                          <>
                            <button
                              onClick={() => setApprovingId(loan.id)}
                              title="Setujui Peminjaman"
                              className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setRejectingId(loan.id)}
                              title="Tolak Peminjaman"
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}

                        {/* Return button if currently active / approved */}
                        {canApprove && (loan.status === 'approved' || loan.status === 'active') && (
                          <Button
                            size="sm"
                            variant="outline"
                            icon={RotateCcw}
                            onClick={() => {
                              setReturnLoan(loan);
                              setReturnCondition('baik');
                              setFineAmount(0);
                              setReturnNotes('');
                            }}
                            className="!text-xs !py-1 !px-2.5"
                          >
                            Kembalikan
                          </Button>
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

      {/* Loan Request Modal */}
      <LoanRequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        onSubmit={handleCreateLoan}
        assets={availableAssets}
        loading={actionLoading}
      />

      {/* Approve Confirmation */}
      <ConfirmDialog
        isOpen={!!approvingId}
        onClose={() => setApprovingId(null)}
        onConfirm={handleApprove}
        title="Setujui Peminjaman"
        message="Stok ketersediaan aset akan otomatis dikurangi setelah peminjaman disetujui."
        confirmText="Ya, Setujui"
        variant="primary"
        loading={actionLoading}
      />

      {/* Reject Modal with reason */}
      <Modal
        isOpen={!!rejectingId}
        onClose={() => setRejectingId(null)}
        title="Tolak Permohonan Peminjaman"
        subtitle="Berikan alasan penolakan untuk pemohon"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <Input
            label="Alasan Penolakan"
            id="rejectionReason"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Contoh: Jadwal bentrok dengan agenda universitas"
            required
          />
          <div className="flex justify-end gap-2 pt-3 border-t">
            <Button variant="outline" onClick={() => setRejectingId(null)}>Batal</Button>
            <Button variant="danger" onClick={handleReject} loading={actionLoading}>Tolak Peminjaman</Button>
          </div>
        </div>
      </Modal>

      {/* Return Inspection Modal */}
      <Modal
        isOpen={!!returnLoan}
        onClose={() => setReturnLoan(null)}
        title="Verifikasi Pengembalian Aset"
        subtitle={`Transaksi: ${returnLoan?.loan_code} - ${returnLoan?.asset_name}`}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleProcessReturn} className="space-y-4">
          <div>
            <Select
              label="Kondisi Fisik Saat Dikembalikan"
              id="returnCondition"
              value={returnCondition}
              onChange={(e) => setReturnCondition(e.target.value)}
              options={[
                { value: 'baik', label: 'Kondisi Baik (Sesuai Semula)' },
                { value: 'rusak_ringan', label: 'Ada Rusak Ringan (Baret/Fungsi Menurun)' },
                { value: 'rusak_berat', label: 'Rusak Berat (Tidak Berfungsi)' },
                { value: 'hilang', label: 'Barang / Komponen Hilang' },
              ]}
            />
          </div>

          <div>
            <Input
              type="number"
              label="Denda / Ganti Rugi (Rp)"
              id="fineAmount"
              value={fineAmount}
              onChange={(e) => setFineAmount(e.target.value)}
              placeholder="0 jika tidak ada denda"
            />
          </div>

          <div>
            <Input
              label="Catatan Hasil Pemeriksaan"
              id="returnNotes"
              value={returnNotes}
              onChange={(e) => setReturnNotes(e.target.value)}
              placeholder="Contoh: Lengkap dengan tas dan adaptor bawaan"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t">
            <Button variant="outline" onClick={() => setReturnLoan(null)}>Batal</Button>
            <Button type="submit" variant="success" loading={actionLoading}>Simpan & Pulihkan Stok</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
