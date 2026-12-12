import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Box,
  CalendarClock,
  RotateCcw,
  Wrench,
  BarChart3,
  Users,
  LogOut,
  X,
  Sparkles,
  Building,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Sarana & Prasarana', path: '/assets', icon: Box },
    { name: 'Peminjaman Aset', path: '/loans', icon: CalendarClock },
    { name: 'Pengembalian', path: '/returns', icon: RotateCcw, roles: ['admin', 'staff'] },
    { name: 'Pemeliharaan', path: '/maintenance', icon: Wrench, roles: ['admin', 'staff'] },
    { name: 'Laporan & Rekap', path: '/reports', icon: BarChart3, roles: ['admin', 'staff'] },
    { name: 'Kelola Pengguna', path: '/users', icon: Users, roles: ['admin'] },
  ];

  const filteredNav = navItems.filter((item) => {
    if (!item.roles) return true;
    return user && item.roles.includes(user.role);
  });

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900/80 backdrop-blur-3xl text-slate-200 border border-white/15 shadow-2xl relative overflow-hidden rounded-r-3xl lg:rounded-[32px]">
      {/* Specular glass reflection top highlight */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/30 border border-white/20">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-extrabold text-white tracking-tight leading-tight">
                SIM-SARPRAS
              </h1>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-white/15 text-brand-300 border border-white/10">
                iOS 26
              </span>
            </div>
            <p className="text-[10px] font-medium text-slate-400">
              Campus Asset System
            </p>
          </div>
        </div>
        {/* Mobile close button */}
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* User profile capsule widget */}
      <div className="px-4 py-3 mx-3.5 my-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-inner">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 border border-white/30 flex items-center justify-center text-white font-extrabold text-xs shadow-md">
            {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-xs font-bold text-white truncate">
              {user?.full_name || 'Pengguna'}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                user?.role === 'admin' 
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                  : user?.role === 'staff' 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              }`}>
                {user?.role || 'User'}
              </span>
              <span className="text-[10px] text-slate-400 truncate">
                {user?.department || 'Kampus'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav items list */}
      <nav className="flex-1 px-3 py-2 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
          <span>Navigasi</span>
          <Sparkles className="w-3 h-3 text-brand-400 opacity-60" />
        </div>
        {filteredNav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 select-none ${
                  isActive
                    ? 'text-white translate-x-1'
                    : 'text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/10 border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebarActivePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 shadow-lg shadow-brand-500/30 border border-white/20"
                    />
                  )}
                  <Icon className="w-4 h-4 flex-shrink-0 relative z-10" />
                  <span className="relative z-10">{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout button */}
      <div className="p-3.5 border-t border-white/10">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-rose-300 hover:bg-rose-500/15 border border-rose-500/20 hover:border-rose-500/40 transition-all duration-200"
        >
          <LogOut className="w-4 h-4 flex-shrink-0 text-rose-400" />
          <span>Keluar Sistem</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Floating Frost Dock) */}
      <aside className="hidden lg:block w-64 h-[calc(100vh-24px)] sticky top-3 my-3 ml-4 flex-shrink-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Overlay) */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
            />
            {/* Slide-in drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-72 max-w-[85%] h-full shadow-2xl z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
