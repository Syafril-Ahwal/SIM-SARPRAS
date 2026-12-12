import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building,
  Lock,
  User,
  ArrowRight,
  Sparkles,
  UserPlus,
  Mail,
  MapPin,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { AuthSplitLayout } from '../components/layout/AuthSplitLayout';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toastError('Mohon isi username dan password');
      return;
    }

    setLoading(true);
    try {
      await login(username, password);
      success('Selamat datang kembali! Berhasil masuk ke sistem.');
      navigate('/');
    } catch (err) {
      toastError(err.message || 'Gagal masuk. Periksa kembali akun Anda.');
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    { icon: Mail, text: 'syafril@sarpras.ac.id', color: 'text-brand-600' },
    { icon: MapPin, text: 'Bagian Sarana & Prasarana Kampus', color: 'text-indigo-600' },
    { icon: ShieldCheck, text: 'Sistem Manajemen Aset Terpadu', color: 'text-emerald-600' },
  ];

  const leftContent = (
    <div className="flex flex-col justify-center h-full space-y-6">
      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/45 border border-white/80 backdrop-blur-xl text-[11px] font-bold text-brand-700 shadow-xs w-fit"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
          <span>iOS 26 Liquid Glass Edition</span>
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
              className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900"
            >
              SIM-SARPRAS
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md font-medium"
          >
            Platform terintegrasi untuk mendata inventaris sarana &amp; prasarana, sirkulasi peminjaman, verifikasi pengembalian, serta pelaporan kampus.
          </motion.p>
        </div>

        {/* Staggered Info Items */}
        <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-700 font-medium">
          {infoItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.25 + idx * 0.08 }}
                whileHover={{ x: 6, transition: { type: 'spring', stiffness: 360, damping: 20 } }}
                className="flex items-center gap-3 p-1.5 -ml-1.5 rounded-2xl hover:bg-white/35 transition-colors"
              >
                <span className={`w-8 h-8 rounded-xl bg-white/55 backdrop-blur-md border border-white/90 flex items-center justify-center ${item.color} shadow-xs flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span>{item.text}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const rightContent = (
    <form onSubmit={handleLogin} className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
        className="mb-2"
      >
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Masuk ke Sistem</h2>
        <p className="text-xs text-slate-600 font-medium mt-0.5">
          Masukkan username atau email dan kata sandi Anda
        </p>
      </motion.div>

      {/* Username Pill Input */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.18 }}
        className="relative"
      >
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username atau Email *"
          required
          className="w-full rounded-full bg-white/45 hover:bg-white/65 focus:bg-white/80 backdrop-blur-xl border border-white/85 focus:border-brand-500/70 px-5 py-3.5 pr-12 text-sm text-slate-900 placeholder:text-slate-500/80 outline-none focus:ring-4 focus:ring-brand-500/15 shadow-sm transition-all"
        />
        <User className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </motion.div>

      {/* Password Pill Input */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.24 }}
        className="relative"
      >
        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Kata Sandi *"
          required
          className="w-full rounded-full bg-white/45 hover:bg-white/65 focus:bg-white/80 backdrop-blur-xl border border-white/85 focus:border-brand-500/70 px-5 py-3.5 pr-20 text-sm text-slate-900 placeholder:text-slate-500/80 outline-none focus:ring-4 focus:ring-brand-500/15 shadow-sm transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPassword((p) => !p)}
          title={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
          className="absolute right-11 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 transition"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
        <Lock className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </motion.div>

      {/* Gradient Pill CTA Button */}
      <motion.button
        type="submit"
        disabled={loading}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.3 }}
        whileHover={{ scale: loading ? 1 : 1.025, y: loading ? 0 : -2 }}
        whileTap={{ scale: loading ? 1 : 0.96 }}
        className="w-full rounded-full py-3.5 px-6 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white font-extrabold text-sm shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/45 border border-white/35 flex items-center justify-center gap-2 transition-all disabled:opacity-50 ios-btn-sheen mt-2"
      >
        {loading ? (
          <span>Memverifikasi...</span>
        ) : (
          <>
            <span>Masuk ke Sistem</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </motion.button>

      {/* Switch to Register */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.36 }}
        className="pt-3 text-center border-t border-white/60"
      >
        <Link
          to="/register"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-800 bg-white/50 hover:bg-white/80 backdrop-blur-md border border-white/85 px-4 py-2 rounded-full shadow-xs transition-all hover:scale-[1.03]"
        >
          <UserPlus className="w-3.5 h-3.5 text-brand-600" />
          Belum punya akun? Daftar di sini
        </Link>
      </motion.div>
    </form>
  );

  return (
    <AuthSplitLayout
      leftLabel="Informasi Portal Kampus"
      rightLabel="Formulir Login"
      leftContent={leftContent}
      rightContent={rightContent}
    />
  );
};
