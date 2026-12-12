import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, CheckCircle2, AlertTriangle, ShieldCheck, Calendar, Clock, Coins } from 'lucide-react';
import { returnService } from '../services/sarprasService';
import { useToast } from '../context/ToastContext';
import { ConditionBadge } from '../components/common/Badge';
import { AnimatedNumber } from '../components/common/AnimatedNumber';
import { formatRupiah, formatDate, formatDateTime, formatRelativeTime } from '../utils/formatters';

const getReturnTimeliness = (returnDate, expectedDate) => {
  if (!returnDate || !expectedDate) return null;
  const actual = new Date(returnDate);
  const expected = new Date(expectedDate);
  if (Number.isNaN(actual.getTime()) || Number.isNaN(expected.getTime())) return null;
  const diffMs = actual.getTime() - expected.getTime();
  if (diffMs <= 0) {
    return { onTime: true, label: 'Tepat Waktu' };
  }
  const lateDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  return { onTime: false, label: `Terlambat ${lateDays} hari` };
};

export const Returns = () => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const { error: toastError } = useToast();

  const fetchReturns = async () => {
    try {
      setLoading(true);
      const res = await returnService.getAll();
      if (res.success && res.data) {
        setReturns(res.data);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat riwayat pengembalian.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReturns();
  }, []);

  const totalReturns = returns.length;
  const onTimeCount = returns.filter((r) => {
    const t = getReturnTimeliness(r.return_date, r.expected_return_date);
    return t ? t.onTime : true;
  }).length;
  const lateCount = totalReturns - onTimeCount;
  const totalFines = returns.reduce((sum, r) => sum + Number(r.fine_amount || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          Riwayat Pengembalian & Verifikasi Fisik
        </h3>
        <p className="text-xs text-slate-500">
          Catatan resmi kondisi sarana saat diserahkan kembali oleh peminjam beserta tanggal verifikasi
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="ios-glass-card rounded-[22px] p-4 border border-white/80"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Total Pengembalian</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">
            <AnimatedNumber value={totalReturns} />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="ios-glass-card rounded-[22px] p-4 border border-white/80"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">Tepat Waktu</span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">
            <AnimatedNumber value={onTimeCount} />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="ios-glass-card rounded-[22px] p-4 border border-white/80"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">Terlambat</span>
          <span className="text-2xl font-black text-rose-600 mt-1 block">
            <AnimatedNumber value={lateCount} />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="ios-glass-card rounded-[22px] p-4 border border-white/80"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 flex items-center gap-1">
            <Coins className="w-3 h-3" /> Total Denda
          </span>
          <span className="text-lg font-black text-slate-900 mt-1.5 block">
            <AnimatedNumber value={totalFines} formatter={formatRupiah} />
          </span>
        </motion.div>
      </div>

      <div className="ios-glass-card rounded-[28px] border border-white/80 shadow-ios-card overflow-hidden">
        {loading ? (
          <div className="p-14 text-center text-slate-400 text-xs font-semibold animate-pulse">
            Memuat catatan pengembalian aset...
          </div>
        ) : returns.length === 0 ? (
          <div className="p-14 text-center text-slate-400 text-xs font-medium">
            Belum ada data pengembalian yang tercatat.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/50 backdrop-blur-md text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-white/70">
                <tr>
                  <th className="py-4 px-4.5">Transaksi & Aset</th>
                  <th className="py-4 px-4.5">Peminjam</th>
                  <th className="py-4 px-4.5">Tanggal Pengembalian</th>
                  <th className="py-4 px-4.5">Kondisi Fisik</th>
                  <th className="py-4 px-4.5">Denda / Ganti Rugi</th>
                  <th className="py-4 px-4.5">Petugas Verifikasi & Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/60">
                {returns.map((item, index) => {
                  const timeliness = getReturnTimeliness(item.return_date, item.expected_return_date);
                  return (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(index * 0.03, 0.3) }}
                    className="hover:bg-slate-50/60 transition"
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200/60 block w-fit mb-1">
                        {item.loan_code}
                      </span>
                      <p className="font-bold text-slate-900 text-xs">{item.asset_name}</p>
                      <p className="text-[10px] text-slate-400">{item.asset_code}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{item.borrower_name}</p>
                      <p className="text-[10px] text-slate-400">{item.borrower_department}</p>
                    </td>

                    <td className="py-3.5 px-4 space-y-1 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <Clock className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{formatDateTime(item.return_date)}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500">
                        <Calendar className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span>Pinjam: {formatDate(item.borrow_date)} • Batas: {formatDate(item.expected_return_date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {timeliness && (
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${
                            timeliness.onTime
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}>
                            {timeliness.onTime ? <CheckCircle2 className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                            {timeliness.label}
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400">
                          {formatRelativeTime(item.return_date)}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <ConditionBadge condition={item.condition_on_return} />
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      {item.fine_amount > 0 ? (
                        <span className="text-rose-600">{formatRupiah(item.fine_amount)}</span>
                      ) : (
                        <span className="text-emerald-600">Rp 0 (Bebas Denda)</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{item.verifier_name}</p>
                      <p className="text-[11px] text-slate-500 italic mt-0.5">
                        "{item.inspection_notes || 'Tidak ada catatan khusus'}"
                      </p>
                    </td>
                  </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
