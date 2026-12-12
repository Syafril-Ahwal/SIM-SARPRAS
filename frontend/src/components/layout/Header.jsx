import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from 'react-router-dom';

export const Header = ({ onOpenMobileMenu }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const formattedNow = now.toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }) + ' • ' + now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/':
        return { title: 'Dashboard Utama', desc: 'Ringkasan operasional dan inventarisasi sarana prasarana' };
      case '/assets':
        return { title: 'Sarana & Prasarana', desc: 'Kelola seluruh aset, kode inventaris, dan status barang' };
      case '/loans':
        return { title: 'Peminjaman Aset', desc: 'Pengajuan, verifikasi, dan pemantauan peminjaman sarana' };
      case '/returns':
        return { title: 'Pengembalian & Inspeksi', desc: 'Verifikasi kondisi dan pencatatan kembali sarana dipinjam' };
      case '/maintenance':
        return { title: 'Pemeliharaan & Servis', desc: 'Tiket perbaikan, perbaikan berkala, dan riwayat teknisi' };
      case '/reports':
        return { title: 'Laporan & Rekapitulasi', desc: 'Cetak dan ekspor data aset sarana & prasarana' };
      case '/users':
        return { title: 'Manajemen Pengguna', desc: 'Daftar akun staf, dosen, dan peminjam sistem' };
      default:
        return { title: 'SIM-SARPRAS', desc: 'Asset Management Portal' };
    }
  };

  const { title, desc } = getPageTitle(location.pathname);

  return (
    <header className="sticky top-3 z-20 mx-4 sm:mx-6 lg:mx-8 my-2 transition-all duration-300">
      <div className="ios-glass rounded-2xl sm:rounded-[24px] px-4.5 sm:px-6 py-3 border border-white/70 shadow-ios-card flex items-center justify-between gap-4">
        {/* Left: Hamburger (mobile) + Page Titles */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 bg-white/40 hover:bg-white/80 border border-white/50 backdrop-blur-md transition shadow-sm"
            aria-label="Buka Menu"
          >
            <Menu className="w-4.5 h-4.5" />
          </button>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug tracking-tight">
                {title}
              </h2>
              <p className="hidden sm:block text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                {desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Dynamic Island Pills & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* iOS Status & Live Date Capsule */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-xl border border-white/80 text-slate-700 text-[11px] font-semibold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sistem Normal</span>
            <span className="text-slate-300">|</span>
            <Calendar className="w-3 h-3 text-brand-600" />
            <span className="text-slate-600 font-semibold">{formattedNow}</span>
          </div>

          {/* User profile avatar with frosted ring */}
          <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-300/40">
            <div className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-brand-500 to-indigo-600 border-2 border-white/80 shadow-md flex items-center justify-center text-white font-extrabold text-xs">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">
                {user?.full_name || 'Tamu'}
              </p>
              <p className="text-[10px] text-brand-600 font-bold uppercase tracking-wider">
                {user?.role || 'User'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
