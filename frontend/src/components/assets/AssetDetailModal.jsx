import React from 'react';
import { Modal } from '../common/Modal';
import { StatusBadge, ConditionBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { AssetThumbnail } from './AssetThumbnail';
import { formatRupiah, formatDate, formatDateTime } from '../../utils/formatters';
import {
  QrCode,
  MapPin,
  Tag,
  Building,
  Calendar,
  Clock,
  DollarSign,
  Send,
} from 'lucide-react';

export const AssetDetailModal = ({
  isOpen,
  onClose,
  asset,
  onBorrowRequest,
  canBorrow = true
}) => {
  if (!asset) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={asset.name}
      subtitle={`Kode Inventaris: ${asset.asset_code}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* Top: Asset image & Quick Badges */}
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-full sm:w-48 h-40 rounded-2xl overflow-hidden bg-white/60 border border-white/80 flex-shrink-0 relative shadow-sm">
            <AssetThumbnail asset={asset} className="w-full h-full" iconSize="w-12 h-12" />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-900/80 text-white backdrop-blur-md border border-white/20">
              {asset.asset_type}
            </span>
          </div>

          <div className="flex-1 space-y-3 w-full">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={asset.availability_status} />
              <ConditionBadge condition={asset.condition_status} />
              <span className="px-3 py-0.5 rounded-full text-[11px] font-bold bg-white/70 text-slate-700 border border-white/80 shadow-xs backdrop-blur-md">
                {asset.category_name}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 shadow-xs">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Unit</span>
                <span className="text-sm font-extrabold text-slate-900">{asset.quantity} {asset.unit}</span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 shadow-xs">
                <span className="text-emerald-700 block text-[10px] uppercase font-bold">Tersedia</span>
                <span className="text-sm font-extrabold text-emerald-800">{asset.available_quantity} {asset.unit}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" />
              <span>{asset.location_name} ({asset.location_building}, {asset.location_floor})</span>
            </div>
          </div>
        </div>

        {/* Detailed Grid Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-white/60 text-xs">
          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <Tag className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Merk / Brand</span>
              <span className="font-extrabold text-slate-900">{asset.brand || '-'}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <DollarSign className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Nilai Perolehan</span>
              <span className="font-extrabold text-slate-900">{formatRupiah(asset.price)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <Calendar className="w-4 h-4 text-emerald-500" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Tanggal Pengadaan / Masuk</span>
              <span className="font-extrabold text-slate-900">{formatDate(asset.acquisition_date)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <QrCode className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Kode QR Barcode</span>
              <span className="font-mono font-bold text-brand-600">{asset.qr_code || asset.asset_code}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <Clock className="w-4 h-4 text-brand-500" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Waktu Dicatat di Sistem</span>
              <span className="font-extrabold text-slate-900">{formatDateTime(asset.created_at)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-slate-700 p-2.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/70">
            <Clock className="w-4 h-4 text-amber-500" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Terakhir Diperbarui</span>
              <span className="font-extrabold text-slate-900">{formatDateTime(asset.updated_at)}</span>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {asset.specification && (
          <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 text-xs shadow-xs">
            <span className="font-extrabold text-slate-800 block mb-1">Spesifikasi Teknis:</span>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line font-medium">{asset.specification}</p>
          </div>
        )}

        {/* Action footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/60">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold bg-white/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/80 text-slate-700 shadow-xs">
              <QrCode className="w-3.5 h-3.5 text-brand-600" />
              <span>{asset.asset_code}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button variant="secondary" size="md" onClick={onClose}>
              Tutup
            </Button>
            {canBorrow && asset.available_quantity > 0 && asset.availability_status === 'tersedia' && (
              <Button
                variant="primary"
                size="md"
                icon={Send}
                onClick={() => {
                  onClose();
                  if (onBorrowRequest) onBorrowRequest(asset);
                }}
              >
                Ajukan Pinjam
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
