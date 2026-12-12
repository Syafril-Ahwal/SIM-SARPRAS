import React, { useState, useEffect } from 'react';
import { Printer, Download, BarChart2, FileSpreadsheet, Building2, Layers } from 'lucide-react';
import { assetService, dashboardService, loanService } from '../services/sarprasService';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { formatRupiah, formatDate, formatDateTime } from '../utils/formatters';

export const Reports = () => {
  const [assets, setAssets] = useState([]);
  const [stats, setStats] = useState(null);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [assetRes, statRes, loanRes] = await Promise.all([
          assetService.getAll({ limit: 500 }),
          dashboardService.getStats(),
          loanService.getAll({ limit: 500 }),
        ]);

        if (assetRes.success) setAssets(assetRes.data.assets || []);
        if (statRes.success) setStats(statRes.data || null);
        if (loanRes.success) setLoans(loanRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const exportAssetsCSV = () => {
    if (assets.length === 0) return;
    const headers = ['Kode Aset', 'Nama Barang', 'Kategori', 'Lokasi', 'Tanggal Masuk', 'Stok', 'Kondisi', 'Status', 'Harga Perolehan'];
    const rows = assets.map((a) => [
      `"${a.asset_code}"`,
      `"${a.name}"`,
      `"${a.category_name}"`,
      `"${a.location_name}"`,
      `"${formatDate(a.acquisition_date)}"`,
      a.quantity,
      `"${a.condition_status}"`,
      `"${a.availability_status}"`,
      a.price,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `rekap_sarpras_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header with Print & Export buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Laporan & Rekapitulasi Inventaris
          </h3>
          <p className="text-xs text-slate-500">
            Laporan resmi data sarana prasarana dan sirkulasi peminjaman
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            icon={Download}
            onClick={exportAssetsCSV}
          >
            Ekspor CSV
          </Button>
          <Button
            variant="primary"
            icon={Printer}
            onClick={handlePrint}
          >
            Cetak Laporan
          </Button>
        </div>
      </div>

      {/* Printable Report Header */}
      <div className="ios-glass-card rounded-[28px] border border-white/80 p-6 sm:p-8 shadow-ios-card print:border-none print:shadow-none print:p-0">
        <div className="border-b-2 border-slate-900 pb-5 mb-6 text-center">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900">
            Laporan Inventarisasi Sarana dan Prasarana
          </h2>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Dicetak pada: {formatDateTime(new Date())} | Sistem Manajemen Sarana dan Prasarana Terpadu
          </p>
        </div>

        {/* Executive Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Item Aset</span>
            <span className="text-2xl font-extrabold text-slate-900">{assets.length}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Unit Fisik</span>
            <span className="text-2xl font-extrabold text-indigo-700">{stats?.metrics?.total_units || 0}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Peminjaman</span>
            <span className="text-2xl font-extrabold text-blue-700">{loans.length}</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Nilai Inventaris</span>
            <span className="text-sm font-extrabold text-emerald-700 mt-1.5 block">
              {formatRupiah(stats?.metrics?.total_asset_value)}
            </span>
          </div>
        </div>

        {/* Detailed Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-200">
            <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3 border-r">No</th>
                <th className="py-2.5 px-3 border-r">Kode Aset</th>
                <th className="py-2.5 px-3 border-r">Nama Sarana / Prasarana</th>
                <th className="py-2.5 px-3 border-r">Kategori</th>
                <th className="py-2.5 px-3 border-r">Ruangan / Gedung</th>
                <th className="py-2.5 px-3 border-r">Tgl Masuk</th>
                <th className="py-2.5 px-3 text-center border-r">Stok</th>
                <th className="py-2.5 px-3 border-r">Kondisi</th>
                <th className="py-2.5 px-3 text-right">Nilai Perolehan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {assets.map((a, index) => (
                <tr key={a.id} className="text-slate-800">
                  <td className="py-2 px-3 border-r text-center">{index + 1}</td>
                  <td className="py-2 px-3 border-r font-mono text-[11px] font-semibold">{a.asset_code}</td>
                  <td className="py-2 px-3 border-r font-medium">{a.name}</td>
                  <td className="py-2 px-3 border-r">{a.category_name}</td>
                  <td className="py-2 px-3 border-r">{a.location_name}</td>
                  <td className="py-2 px-3 border-r whitespace-nowrap">{formatDate(a.acquisition_date)}</td>
                  <td className="py-2 px-3 border-r text-center font-bold">{a.quantity} {a.unit}</td>
                  <td className="py-2 px-3 border-r capitalize">{a.condition_status.replace('_', ' ')}</td>
                  <td className="py-2 px-3 text-right font-medium">{formatRupiah(a.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Report Signature Footer for Printing */}
        <div className="mt-12 pt-8 hidden print:grid grid-cols-2 text-center text-xs">
          <div>
            <p className="text-slate-500 mb-16">Mengetahui,<br />Kepala Biro Umum & Sarpras</p>
            <p className="font-bold underline">Prof. Dr. Ir. H. Suwandi, M.Eng</p>
            <p className="text-slate-400">NIP. 19750812 200003 1 002</p>
          </div>
          <div>
            <p className="text-slate-500 mb-16">Petugas Pengelola Aset,<br />Penanggung Jawab Inventaris</p>
            <p className="font-bold underline">Syafril Ahwal, S.Kom</p>
            <p className="text-slate-400">NIP. 19910415 201801 1 004</p>
          </div>
        </div>
      </div>
    </div>
  );
};
