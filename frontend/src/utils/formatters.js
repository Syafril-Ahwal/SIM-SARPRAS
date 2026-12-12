export const formatRupiah = (number) => {
  if (number === null || number === undefined) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
};

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '';
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} mnt lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay} hari lalu`;
  return formatDate(dateString);
};

export const getStatusBadge = (status) => {
  const map = {
    tersedia: { label: 'Tersedia', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    dipinjam: { label: 'Sedang Dipinjam', bg: 'bg-blue-100 text-blue-800 border-blue-200' },
    dalam_perbaikan: { label: 'Maintenance / Servis', bg: 'bg-amber-100 text-amber-800 border-amber-200' },
    disposisi: { label: 'Disposisi / Afkir', bg: 'bg-rose-100 text-rose-800 border-rose-200' },

    // Loan status
    pending: { label: 'Menunggu Persetujuan', bg: 'bg-amber-100 text-amber-800 border-amber-200' },
    approved: { label: 'Disetujui', bg: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
    rejected: { label: 'Ditolak', bg: 'bg-rose-100 text-rose-800 border-rose-200' },
    active: { label: 'Sedang Dipinjam', bg: 'bg-blue-100 text-blue-800 border-blue-200' },
    returned: { label: 'Dikembalikan', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    overdue: { label: 'Terlambat', bg: 'bg-rose-100 text-rose-800 border-rose-200' },

    // Maintenance status
    antrean: { label: 'Dalam Antrean', bg: 'bg-slate-100 text-slate-800 border-slate-200' },
    proses: { label: 'Sedang Dikerjakan', bg: 'bg-amber-100 text-amber-800 border-amber-200' },
    selesai: { label: 'Selesai Diperbaiki', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  };

  return map[status] || { label: status, bg: 'bg-slate-100 text-slate-700 border-slate-200' };
};

export const getConditionBadge = (condition) => {
  const map = {
    baik: { label: 'Kondisi Baik', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    rusak_ringan: { label: 'Rusak Ringan', bg: 'bg-amber-50 text-amber-700 border-amber-200' },
    rusak_berat: { label: 'Rusak Berat', bg: 'bg-rose-50 text-rose-700 border-rose-200' },
    hilang: { label: 'Hilang', bg: 'bg-slate-50 text-slate-700 border-slate-200' },
  };
  return map[condition] || { label: condition, bg: 'bg-slate-50 text-slate-700 border-slate-200' };
};
