import React from 'react';
import { motion } from 'framer-motion';
import { Building, ShieldCheck, Layers, Cpu, Sparkles } from 'lucide-react';
import { LiquidAuroraBackground } from '../common/LiquidAuroraBackground';

/**
 * Light Liquid-Glass Split Layout for Login & Register.
 * Uses vivid moving aurora blobs behind ultra-translucent frosted glass cards
 * so the glassmorphism blur & refraction is visibly alive.
 */
export const AuthSplitLayout = ({
  leftLabel,
  rightLabel,
  leftContent,
  rightContent,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8eeff] via-[#f3ecff] to-[#e4f7ff] text-slate-900 flex flex-col justify-between relative overflow-hidden select-none">
      <LiquidAuroraBackground />

      {/* Main Centered Split Cards */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-6 sm:py-8">
        <div className="w-full max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* LEFT GLASS CARD */}
            <motion.div
              initial={{ opacity: 0, x: -36, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className="flex flex-col"
            >
              {leftLabel && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center text-xs sm:text-sm font-bold tracking-wide text-slate-600 mb-3"
                >
                  {leftLabel}
                </motion.p>
              )}

              <div className="relative flex-1 group">
                {/* Soft under-card colored glow */}
                <div className="absolute -bottom-4 inset-x-10 h-8 bg-indigo-500/20 blur-2xl rounded-full pointer-events-none" />

                <div className="relative h-full rounded-[32px] bg-white/28 hover:bg-white/35 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 p-7 sm:p-9 shadow-[0_24px_60px_-12px_rgba(79,70,229,0.20),inset_0_1px_2px_rgba(255,255,255,0.95)] overflow-hidden flex flex-col justify-between transition-colors duration-300">
                  {/* Diagonal Glass Refraction Gloss */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(125deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.14) 38%, transparent 38.5%, transparent 100%)',
                    }}
                  />
                  {/* Repeating subtle glass sheen sweep */}
                  <motion.div
                    animate={{ x: ['-140%', '260%'] }}
                    transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-12 pointer-events-none"
                  />
                  {/* Luminous White Edge Borders */}
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent pointer-events-none" />
                  <div className="absolute left-0 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-transparent via-white/95 to-transparent pointer-events-none" />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    {leftContent}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT GLASS CARD */}
            <motion.div
              initial={{ opacity: 0, x: 36, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.08 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className="flex flex-col"
            >
              {rightLabel && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 }}
                  className="text-center text-xs sm:text-sm font-bold tracking-wide text-slate-600 mb-3"
                >
                  {rightLabel}
                </motion.p>
              )}

              <div className="relative flex-1 group">
                {/* Soft under-card purple/indigo glow */}
                <div className="absolute -bottom-4 inset-x-10 h-8 bg-purple-500/20 blur-2xl rounded-full pointer-events-none" />

                <div className="relative h-full rounded-[32px] bg-white/30 hover:bg-white/38 backdrop-blur-2xl backdrop-saturate-150 border border-white/85 p-7 sm:p-9 shadow-[0_24px_60px_-12px_rgba(99,102,241,0.22),inset_0_1px_2px_rgba(255,255,255,0.95)] overflow-hidden flex flex-col justify-center transition-colors duration-300">
                  {/* Diagonal Glass Refraction Gloss */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(125deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 40%, transparent 40.5%, transparent 100%)',
                    }}
                  />
                  {/* Repeating subtle glass sheen sweep */}
                  <motion.div
                    animate={{ x: ['-140%', '260%'] }}
                    transition={{ duration: 2.2, delay: 1.2, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-12 pointer-events-none"
                  />
                  {/* Luminous White Edge Borders */}
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent pointer-events-none" />
                  <div className="absolute right-0 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-transparent via-white/95 to-transparent pointer-events-none" />

                  <div className="relative z-10">{rightContent}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Subtle Horizon Line & Compact Glass Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-6 pt-1"
      >
        <div className="relative mb-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs text-slate-600">
          <div className="col-span-2 sm:col-span-1 space-y-1.5">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold tracking-tight text-sm">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-sm">
                <Building className="w-3.5 h-3.5 text-white" />
              </span>
              SIM-SARPRAS
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Sistem Manajemen Sarana &amp; Prasarana Kampus
            </p>
            <p className="text-[10px] text-slate-400 font-semibold">
              &copy; {new Date().getFullYear()} Syafril Ahwal, S.Kom
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-slate-800 font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-brand-600" /> Modul
            </p>
            <p className="text-[11px] leading-relaxed">Inventaris, Peminjaman, Pengembalian, Servis &amp; Laporan</p>
          </div>

          <div className="space-y-1">
            <p className="text-slate-800 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Hak Akses
            </p>
            <p className="text-[11px] leading-relaxed">Admin, Staff Sarpras &amp; Peminjam (Dosen/Mahasiswa)</p>
          </div>

          <div className="space-y-1">
            <p className="text-slate-800 font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-purple-600" /> Arsitektur
            </p>
            <p className="text-[11px] leading-relaxed flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-500 flex-shrink-0" />
              React.js • Express • MySQL
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};
