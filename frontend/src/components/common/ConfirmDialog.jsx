import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle } from 'lucide-react';

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  variant = 'danger',
  loading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="flex flex-col items-center text-center py-2">
        <div className={`w-14 h-14 rounded-3xl flex items-center justify-center mb-4 shadow-lg border border-white/40 ${
          variant === 'danger'
            ? 'bg-gradient-to-tr from-rose-500 to-red-600 text-white shadow-rose-500/30'
            : 'bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-amber-500/30'
        }`}>
          <AlertTriangle className="w-7 h-7" />
        </div>
        <p className="text-sm text-slate-600 mb-6 font-medium leading-relaxed">
          {message}
        </p>
        <div className="flex items-center justify-center gap-3 w-full">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
            className="w-1/2"
          >
            {cancelText}
          </Button>
          <Button
            variant={variant}
            onClick={onConfirm}
            loading={loading}
            className="w-1/2"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
