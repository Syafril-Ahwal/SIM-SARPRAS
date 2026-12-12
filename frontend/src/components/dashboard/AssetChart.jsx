import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Card } from '../common/Card';
import { Layers, Activity } from 'lucide-react';

// Register Chart.js modules
ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const getConditionConfig = (status) => {
  switch (status) {
    case 'baik':
      return { label: 'Kondisi Baik', color: '#10b981', bg: 'bg-emerald-500', text: 'text-emerald-700' };
    case 'rusak_ringan':
      return { label: 'Rusak Ringan', color: '#f59e0b', bg: 'bg-amber-500', text: 'text-amber-700' };
    case 'rusak_berat':
      return { label: 'Rusak Berat', color: '#f43f5e', bg: 'bg-rose-500', text: 'text-rose-700' };
    default:
      return { label: status, color: '#94a3b8', bg: 'bg-slate-400', text: 'text-slate-700' };
  }
};

export const AssetChart = ({ conditionDistribution = [], categoryDistribution = [] }) => {
  const totalConditions = conditionDistribution.reduce((acc, curr) => acc + Number(curr.count), 0) || 1;

  // ── Doughnut chart data (Kondisi Aset) ──────────────────────────────
  const doughnutData = {
    labels: conditionDistribution.map((d) => getConditionConfig(d.condition_status).label),
    datasets: [
      {
        data: conditionDistribution.map((d) => Number(d.count)),
        backgroundColor: conditionDistribution.map((d) => getConditionConfig(d.condition_status).color),
        borderColor: 'rgba(255,255,255,0.8)',
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '68%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.parsed} unit`,
        },
        backgroundColor: 'rgba(15,23,42,0.85)',
        titleFont: { size: 11, weight: 'bold' },
        bodyFont: { size: 11 },
        padding: 10,
        cornerRadius: 10,
        borderColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
      },
    },
  };

  // ── Bar chart data (Kategori Aset) ──────────────────────────────────
  const barColors = ['#6366f1', '#3b82f6', '#0ea5e9', '#14b8a6', '#a855f7', '#ec4899', '#f97316'];
  const topCategories = categoryDistribution.slice(0, 7);

  const barData = {
    labels: topCategories.map((c) => c.name),
    datasets: [
      {
        label: 'Jumlah Unit',
        data: topCategories.map((c) => Number(c.count)),
        backgroundColor: topCategories.map((_, i) => barColors[i % barColors.length] + 'cc'),
        borderColor: topCategories.map((_, i) => barColors[i % barColors.length]),
        borderWidth: 2,
        borderRadius: 10,
        borderSkipped: false,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.x} unit`,
        },
        backgroundColor: 'rgba(15,23,42,0.85)',
        titleFont: { size: 11, weight: 'bold' },
        bodyFont: { size: 11 },
        padding: 10,
        cornerRadius: 10,
        borderColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(148,163,184,0.15)', drawBorder: false },
        ticks: { font: { size: 10 }, color: '#94a3b8' },
        border: { display: false },
      },
      y: {
        grid: { display: false },
        ticks: {
          font: { size: 10, weight: '600' },
          color: '#475569',
          callback: (val, idx) => {
            const name = topCategories[idx]?.name || '';
            return name.length > 16 ? name.slice(0, 15) + '…' : name;
          },
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* ── Doughnut: Kondisi Aset ───────────────────────────────────── */}
      <Card hoverEffect className="flex flex-col">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-2xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 flex items-center justify-center shadow-xs">
            <Activity className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">Distribusi Kondisi Sarana</h4>
            <p className="text-[11px] text-slate-500 font-medium">Kesehatan fisik seluruh aset terdaftar</p>
          </div>
        </div>

        {conditionDistribution.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-10">Belum ada data kondisi.</p>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Doughnut */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="w-44 h-44 flex-shrink-0 relative"
            >
              <Doughnut data={doughnutData} options={doughnutOptions} />
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black text-slate-900 leading-none">
                  {conditionDistribution.reduce((s, d) => s + Number(d.count), 0)}
                </span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Total Unit</span>
              </div>
            </motion.div>

            {/* Legend */}
            <div className="flex-1 w-full space-y-2.5">
              {conditionDistribution.map((item, idx) => {
                const cfg = getConditionConfig(item.condition_status);
                const pct = Math.round((Number(item.count) / totalConditions) * 100);
                return (
                  <motion.div
                    key={item.condition_status}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-white/15 hover:bg-white/35 transition-all border border-white/25"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-3 h-3 rounded-full ${cfg.bg} shadow-xs flex-shrink-0`} />
                      <span className="font-bold text-slate-700">{cfg.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900">{item.count} Unit</span>
                      <span className="text-slate-400">({pct}%)</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </Card>

      {/* ── Bar: Kategori Inventaris ─────────────────────────────────── */}
      <Card hoverEffect className="flex flex-col">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-2xl bg-brand-500/15 border border-brand-500/25 text-brand-600 flex items-center justify-center shadow-xs">
            <Layers className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">Kategori Inventaris</h4>
            <p className="text-[11px] text-slate-500 font-medium">Sebaran aset berdasarkan klasifikasi (Chart.js)</p>
          </div>
        </div>

        {topCategories.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-10">Belum ada data kategori.</p>
        ) : (
          <div className="flex-1">
            <Bar data={barData} options={barOptions} />
          </div>
        )}
      </Card>
    </div>
  );
};
