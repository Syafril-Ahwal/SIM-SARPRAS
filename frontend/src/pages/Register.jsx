import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building,
  Lock,
  User,
  Mail,
  Phone,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  GraduationCap,
  UserCog,
  Shield,
  ChevronDown,
} from 'lucide-react';
import { authService } from '../services/sarprasService';
import { useToast } from '../context/ToastContext';
import { AuthSplitLayout } from '../components/layout/AuthSplitLayout';

export const Register = () => {
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'peminjam',
    department: '',
    phone: '',
  });

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.full_name || !form.username || !form.email || !form.password) {
      toastError('Nama lengkap, username, email, dan password wajib diisi.');
      return;
    }
    if (form.password.length < 6) {
      toastError('Password minimal 6 karakter.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toastError('Konfirmasi password tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      await authService.register(payload);
      success('Akun berhasil dibuat! Silakan login.');
      navigate('/login');
    } catch (err) {
      toastError(err.message || 'Gagal membuat akun. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const pillInputClass =
    'w-full rounded-full bg-white/45 hover:bg-white/65 focus:bg-white/80 backdrop-blur-xl border border-white/85 focus:border-brand-500/70 px-5 py-3 pr-10 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500/80 outline-none focus:ring-4 focus:ring-brand-500/15 shadow-sm transition-all';

  const roleGuides = [
    {
      icon: GraduationCap,
      color: 'text-emerald-600',
      title: 'Peminjam (Dosen / Mahasiswa)',
      desc: 'Ajukan peminjaman barang/ruang & pantau status persetujuan',
    },
    {
      icon: UserCog,
      color: 'text-amber-600',
      title: 'Staff Sarpras',
      desc: 'Verifikasi pengembalian aset, denda & tiket perbaikan',
    },
    {
      icon: Shield,
      color: 'text-rose-600',
      title: 'Administrator',
      desc: 'Kelola master aset, persetujuan & manajemen akun pengguna',
    },
  ];

  const leftContent = (
    <div className="flex flex-col justify-between h-full space-y-6">
      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/45 border border-white/80 backdrop-blur-xl text-[11px] font-bold text-brand-700 shadow-xs w-fit"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
          <span>Registrasi Akun Mandiri</span>
        </motion.div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-3.5">
            <motion.div
              initial={{ scale: 0.6, rotate: -15, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.12 }}
              className="flex-shrink-0"
            >
              <motion.div
                animate={{ y: [0, -5, 0], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30 border border-white/50"
              >
                <Building className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="text-3xl font-black tracking-tight text-slate-900"
            >
              Gabung Sarpras
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md font-medium"
          >
            Daftarkan akun baru untuk mengakses portal SIM-SARPRAS sesuai peran Anda di lingkungan kampus.
          </motion.p>
        </div>

        {/* Staggered Role Guides */}
        <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
          {roleGuides.map((g, idx) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.25 + idx * 0.08 }}
                whileHover={{ x: 6, transition: { type: 'spring', stiffness: 360, damping: 20 } }}
                className="flex items-start gap-3 p-1.5 -ml-1.5 rounded-2xl hover:bg-white/35 transition-colors"
              >
                <span className={`w-8 h-8 rounded-xl bg-white/55 backdrop-blur-md border border-white/90 flex items-center justify-center ${g.color} shadow-xs flex-shrink-0 mt-0.5`}>
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-bold text-slate-900 block text-xs">{g.title}</span>
                  <span className="text-[11px] text-slate-600">{g.desc}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.42 }}
        className="pt-5 border-t border-white/60"
      >
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:text-brand-800 bg-white/50 hover:bg-white/80 backdrop-blur-md border border-white/85 px-4 py-2.5 rounded-full shadow-xs transition-all hover:scale-[1.03]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Sudah punya akun? Kembali ke Login
        </Link>
      </motion.div>
    </div>
  );

  const rightContent = (
    <form onSubmit={handleSubmit} className="space-y-3">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
        className="mb-1"
      >
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Buat Akun Baru</h2>
        <p className="text-xs text-slate-600 font-medium mt-0.5">
          Lengkapi data diri Anda untuk membuat akun
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        className="relative"
      >
        <input
          id="full_name"
          type="text"
          value={form.full_name}
          onChange={set('full_name')}
          placeholder="Nama Lengkap * (Contoh: Budi Santoso, S.T)"
          required
          className={pillInputClass}
        />
        <User className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="relative">
          <input
            id="username"
            type="text"
            value={form.username}
            onChange={set('username')}
            placeholder="Username * (tanpa spasi)"
            required
            className={pillInputClass}
          />
          <User className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="Email *"
            required
            className={pillInputClass}
          />
          <Mail className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="relative">
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={set('password')}
            placeholder="Password * (Min. 6 kar.)"
            required
            className={pillInputClass}
          />
          <Lock className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <input
            id="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={set('confirmPassword')}
            placeholder="Konfirmasi Password *"
            required
            className={pillInputClass}
          />
          <Lock className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </motion.div>

      {/* Role Selector Pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
        className="relative"
      >
        <select
          id="role"
          value={form.role}
          onChange={set('role')}
          className={`${pillInputClass} appearance-none cursor-pointer`}
        >
          <option value="peminjam">🎓 Peminjam (Dosen / Mahasiswa)</option>
          <option value="staff">⚙️ Staff Sarpras</option>
          <option value="admin">🛡️ Administrator</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="relative">
          <input
            id="department"
            type="text"
            value={form.department}
            onChange={set('department')}
            placeholder="Departemen / Prodi"
            className={pillInputClass}
          />
          <Briefcase className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="relative">
          <input
            id="phone"
            type="text"
            value={form.phone}
            onChange={set('phone')}
            placeholder="No. Telepon (+62...)"
            className={pillInputClass}
          />
          <Phone className="w-3.5 h-3.5 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </motion.div>

      <motion.button
        type="submit"
        disabled={loading}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.36 }}
        whileHover={{ scale: loading ? 1 : 1.025, y: loading ? 0 : -2 }}
        whileTap={{ scale: loading ? 1 : 0.96 }}
        className="w-full rounded-full py-3.5 px-6 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white font-extrabold text-sm shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/45 border border-white/35 flex items-center justify-center gap-2 transition-all disabled:opacity-50 ios-btn-sheen mt-2"
      >
        {loading ? (
          <span>Membuat Akun...</span>
        ) : (
          <>
            <span>Buat Akun Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </motion.button>
    </form>
  );

  return (
    <AuthSplitLayout
      leftLabel="Panduan Akses Pengguna"
      rightLabel="Formulir Pendaftaran"
      leftContent={leftContent}
      rightContent={rightContent}
    />
  );
};
