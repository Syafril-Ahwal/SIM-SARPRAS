import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Building2,
  CalendarClock,
  Wrench,
  Clock,
  Coins,
  PlusCircle,
  Send,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { dashboardService, assetService, loanService } from '../services/sarprasService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { StatCard } from '../components/dashboard/StatCard';
import { AssetChart } from '../components/dashboard/AssetChart';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { Button } from '../components/common/Button';
import { AssetFormModal } from '../components/assets/AssetFormModal';
import { LoanRequestModal } from '../components/loans/LoanRequestModal';
import { ActionReceiptBanner } from '../components/common/ActionReceiptBanner';
import { AnimatedNumber } from '../components/common/AnimatedNumber';
import { formatRupiah, formatDate, formatDateTime } from '../utils/formatters';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useAuth();
  const { success, error: toastError } = useToast();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [receipt, setReceipt] = useState(null);

  // Modals state
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [availableAssets, setAvailableAssets] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getStats();
      if (res.success && res.data) {
        setStats(res.data);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat ringkasan statistik dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const fetchMetaAndAssets = async () => {
    try {
      const metaRes = await assetService.getMetadata();
      if (metaRes.success && metaRes.data) {
        setCategories(metaRes.data.categories || []);
        setLocations(metaRes.data.locations || []);
      }
      const assetRes = await assetService.getAll({ availability_status: 'tersedia' });
      if (assetRes.success && assetRes.data) {
        setAvailableAssets(assetRes.data.assets || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchMetaAndAssets();
  }, []);

  const handleCreateAsset = async (formData) => {
    setActionLoading(true);
    try {
      const res = await assetService.create(formData);
      const created = res?.data;
      success('Aset baru berhasil ditambahkan ke inventaris!');
      setReceipt({
        id: created?.id || Date.now(),
        badge: 'Barang Masuk Berhasil Dicatat',
        code: created?.asset_code,
        title: `${created?.name || formData.name} (${created?.quantity || formData.quantity} ${created?.unit || formData.unit})`,
        subtitle: `${created?.category_name || 'Sarpras'} • ${created?.location_name || ''}`,
        dates: [
          { label: 'Tgl Pengadaan', value: formatDate(created?.acquisition_date || formData.acquisition_date), icon: 'calendar' },
          { label: 'Dicatat Sistem', value: formatDateTime(created?.created_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setIsAssetModalOpen(false);
      fetchDashboardData();
      fetchMetaAndAssets();
    } catch (err) {
      toastError(err.message || 'Gagal menambahkan aset.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateLoan = async (formData) => {
    setActionLoading(true);
    try {
      const res = await loanService.create(formData);
      const created = res?.data;
      success('Pengajuan peminjaman berhasil dikirim!');
      setReceipt({
        id: created?.id || Date.now(),
        badge: created?.status === 'approved' ? 'Peminjaman Disetujui Otomatis' : 'Pengajuan Peminjaman Terkirim',
        code: created?.loan_code,
        title: `${created?.asset_name || 'Aset Dipinjam'} (${created?.quantity_borrowed || formData.quantity_borrowed} ${created?.asset_unit || 'Unit'})`,
        subtitle: `Keperluan: ${created?.purpose || formData.purpose}`,
        dates: [
          { label: 'Tgl Mulai Pinjam', value: formatDateTime(created?.borrow_date || formData.borrow_date), icon: 'calendar' },
          { label: 'Rencana Kembali', value: formatDateTime(created?.expected_return_date || formData.expected_return_date), icon: 'calendar' },
          { label: 'Waktu Pengajuan', value: formatDateTime(created?.created_at || new Date()), icon: 'clock', highlight: true },
        ],
      });
      setIsLoanModalOpen(false);
      fetchDashboardData();
      fetchMetaAndAssets();
    } catch (err) {
      toastError(err.message || 'Gagal mengajukan peminjaman.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading && !stats) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-28 bg-slate-200/60 rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-200/60 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const metrics = stats?.metrics || {};

  return (
    <div className="space-y-6">
      {/* Receipt Output Banner when quick action finishes */}
      <ActionReceiptBanner receipt={receipt} onClose={() => setReceipt(null)} />

      {/* iOS 26 Frosted Glass Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="ios-glass-card rounded-[32px] p-6 sm:p-8 text-slate-900 relative overflow-hidden bg-white/30 backdrop-blur-2xl border border-white/85 shadow-ios-card"
      >
        {/* Diagonal Glass Refraction Gloss + Top Specular Highlight */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 38%, transparent 38.5%, transparent 100%)',
          }}
        />
        <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />

        {/* Holographic light gradient orbs inside banner (floating animation) */}
        <motion.div
          animate={{ x: [0, 18, -10, 0], y: [0, -14, 10, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-16 -right-16 w-80 h-80 bg-gradient-to-br from-brand-400/25 via-purple-400/20 to-pink-400/20 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ x: [0, -20, 12, 0], y: [0, 12, -10, 0], scale: [1, 0.94, 1.06, 1] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-10 left-1/3 w-60 h-60 bg-gradient-to-tr from-cyan-400/25 to-blue-400/15 rounded-full blur-2xl pointer-events-none"
        />
        {/* Repeating subtle glass sheen sweep */}
        <motion.div
          animate={{ x: ['-140%', '260%'] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5.5, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-12 pointer-events-none"
        />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-xl text-brand-700 text-xs font-bold mb-3 border border-white/80 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Portal Sarpras • iOS 26 Liquid Edition
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.14 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Halo, {user?.full_name || 'Pengguna'}!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.2 }}
              className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-xl leading-relaxed font-medium"
            >
              Selamat datang di portal pengelolaan sarana dan prasarana. Pantau inventaris, sirkulasi peminjaman, dan riwayat pemeliharaan secara real-time dengan tampilan modern.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.38, delay: 0.22 }}
            className="flex flex-wrap items-center gap-3"
          >
            {(user?.role === 'admin' || user?.role === 'staff') && (
              <Button
                variant="primary"
                size="md"
                icon={PlusCircle}
                onClick={() => setIsAssetModalOpen(true)}
                className="!rounded-full shadow-lg shadow-brand-500/25"
              >
                Tambah Aset
              </Button>
            )}
            <Button
              variant="secondary"
              size="md"
              icon={Send}
              onClick={() => setIsLoanModalOpen(true)}
              className="!rounded-full !bg-white/60 hover:!bg-white/90 text-slate-800 border-white/90 shadow-sm backdrop-blur-xl"
            >
              Ajukan Pinjam
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* KPI Cards Grid (Klik kartu langsung menuju tab terkait) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatCard
          title="Total Sarana (Barang)"
          value={<AnimatedNumber value={metrics.sarana_count || 0} />}
          subtitle={`${metrics.total_units || 0} unit fisik tercatat`}
          icon={Box}
          color="indigo"
          trend="Inventaris Aktif"
          delay={0.06}
          to="/assets?type=sarana"
        />

        <StatCard
          title="Total Prasarana (Ruang)"
          value={<AnimatedNumber value={metrics.prasarana_count || 0} />}
          subtitle="Gedung & fasilitas kampus"
          icon={Building2}
          color="blue"
          trend="Fasilitas Gedung"
          delay={0.12}
          to="/assets?type=prasarana"
        />

        <StatCard
          title="Aset Sedang Dipinjam"
          value={<AnimatedNumber value={metrics.active_loans || 0} />}
          subtitle={`${metrics.pending_loans || 0} permohonan antre`}
          icon={CalendarClock}
          color="amber"
          trend="Sirkulasi Berjalan"
          delay={0.18}
          to="/loans?status=active"
        />

        <StatCard
          title="Dalam Pemeliharaan"
          value={<AnimatedNumber value={metrics.under_maintenance || 0} />}
          subtitle="Aset dalam perbaikan"
          icon={Wrench}
          color="rose"
          trend="Perlu Penanganan"
          delay={0.24}
          to={user?.role === 'admin' || user?.role === 'staff' ? '/maintenance' : undefined}
        />
      </div>

      {/* Financial Asset Value Capsule */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        className="ios-glass-card rounded-[28px] p-5 sm:p-5.5 border border-white/80 bg-white/30 backdrop-blur-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-ios-card relative overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 38%, transparent 38.5%, transparent 100%)',
          }}
        />
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-11 h-11 rounded-[20px] bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-brand-500/25 border border-white/30">
            <Coins className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Estimasi Total Nilai Aset Terdaftar
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              <AnimatedNumber value={metrics.total_asset_value || 0} formatter={formatRupiah} duration={1} />
            </span>
          </div>
        </div>
        <Link
          to="/assets"
          className="relative z-10 text-xs font-bold text-brand-700 hover:text-brand-800 bg-white/55 hover:bg-white/85 backdrop-blur-xl px-4 py-2 rounded-full border border-white/90 shadow-xs flex items-center gap-1.5 self-end sm:self-auto transition-all hover:scale-[1.03]"
        >
          Lihat Rincian Aset <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </motion.div>

      {/* Visual Analytics Charts */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <AssetChart
          conditionDistribution={stats?.condition_distribution || []}
          categoryDistribution={stats?.category_distribution || []}
        />
      </motion.div>

      {/* Recent Activities Feed */}
      <RecentActivity activities={stats?.recent_activities || []} />

      {/* Add Asset Modal */}
      <AssetFormModal
        isOpen={isAssetModalOpen}
        onClose={() => setIsAssetModalOpen(false)}
        onSubmit={handleCreateAsset}
        categories={categories}
        locations={locations}
        loading={actionLoading}
      />

      {/* Loan Request Modal */}
      <LoanRequestModal
        isOpen={isLoanModalOpen}
        onClose={() => setIsLoanModalOpen(false)}
        onSubmit={handleCreateLoan}
        assets={availableAssets}
        loading={actionLoading}
      />
    </div>
  );
};
