import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-2xl',
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop with heavy blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xl transition-opacity"
          />

          {/* iOS 26 Frosted Sheet Modal */}
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className={`relative transform overflow-hidden rounded-[30px] sm:rounded-[34px] bg-white/80 backdrop-blur-3xl text-left shadow-2xl transition-all w-full ${maxWidth} border border-white/90 shadow-[0_25px_70px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.95)]`}
            >
              {/* Header with glass sheen */}
              <div className="flex items-center justify-between px-6 sm:px-7 py-4.5 border-b border-white/60 bg-white/40">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-tight">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full p-1.5 text-slate-400 hover:text-slate-800 bg-white/50 hover:bg-white/80 border border-white/80 shadow-xs transition"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-7">{children}</div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
