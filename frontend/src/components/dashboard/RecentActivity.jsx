import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../common/Card';
import { StatusBadge } from '../common/Badge';
import { formatDateTime, formatRelativeTime } from '../../utils/formatters';
import { CalendarClock, ArrowUpRight, Calendar, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RecentActivity = ({ activities = [] }) => {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <CalendarClock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">Aktivitas Peminjaman Terbaru</h4>
            <p className="text-xs text-slate-500">Transaksi permohonan dan sirkulasi aset terkini lengkap dengan tanggal</p>
          </div>
        </div>
        <Link
          to="/loans"
          className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition"
        >
          Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {activities.length === 0 ? (
        <p className="text-xs text-slate-400 py-6 text-center">Belum ada aktivitas tercatat.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {activities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              whileHover={{ x: 4 }}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs rounded-xl px-2 -mx-2 hover:bg-white/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500/15 to-indigo-500/15 border border-brand-200/60 flex items-center justify-center text-brand-700 font-bold text-[11px] flex-shrink-0">
                  {item.user_name ? item.user_name.charAt(0) : 'U'}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-slate-800 truncate">
                      {item.user_name}
                    </p>
                    <span className="font-mono text-[10px] font-bold text-brand-600 bg-brand-50/80 px-1.5 py-0.2 rounded border border-brand-200/50">
                      {item.loan_code}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    Meminjam <span className="font-semibold text-slate-700">{item.asset_name}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 flex-shrink-0 pl-11 sm:pl-0">
                <div className="flex flex-col sm:items-end text-[10px] text-slate-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                    <Calendar className="w-3 h-3 text-brand-500" />
                    Pinjam: {formatDateTime(item.borrow_date)}
                  </span>
                  {item.actual_return_date ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                      <RotateCcw className="w-3 h-3" />
                      Kembali: {formatDateTime(item.actual_return_date)}
                    </span>
                  ) : (
                    item.created_at && (
                      <span className="text-[10px] text-slate-400">
                        Dicatat {formatRelativeTime(item.created_at)}
                      </span>
                    )
                  )}
                </div>
                <StatusBadge status={item.status} />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </Card>
  );
};
