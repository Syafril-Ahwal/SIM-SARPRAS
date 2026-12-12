import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Calendar, Clock, X, Sparkles } from 'lucide-react';

/**
 * Animated confirmation receipt banner shown after creating/updating assets,
 * submitting/approving loans, or verifying asset returns.
 */
export const ActionReceiptBanner = ({ receipt, onClose }) => {
  return (
    <AnimatePresence>
      {receipt && (
        <motion.div
          key={receipt.id || receipt.code}
          initial={{ opacity: 0, y: -16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          className="ios-glass-card rounded-[26px] p-4.5 sm:p-5 border border-emerald-300/60 bg-gradient-to-r from-emerald-50/80 via-white/70 to-indigo-50/70 shadow-lg shadow-emerald-500/10 relative overflow-hidden"
        >
          {/* Subtle animated shimmer accent */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.08 }}
                className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25 flex-shrink-0 border border-white/40"
              >
                <CheckCircle2 className="w-6 h-6" />
              </motion.div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/15 text-emerald-700 border border-emerald-500/25">
                    <Sparkles className="w-3 h-3" />
                    {receipt.badge || 'Tercatat di Sistem'}
                  </span>
                  {receipt.code && (
                    <span className="font-mono text-[11px] font-bold text-brand-700 bg-white/80 px-2 py-0.5 rounded-lg border border-brand-200/70">
                      {receipt.code}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                    {receipt.title}
                  </h4>
                  {receipt.subtitle && (
                    <p className="text-xs text-slate-600 font-medium">{receipt.subtitle}</p>
                  )}
                </div>

                {/* Output Date Badges */}
                {receipt.dates?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {receipt.dates.map((d, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + idx * 0.06 }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold border backdrop-blur-md shadow-2xs ${
                          d.highlight
                            ? 'bg-brand-50/90 text-brand-700 border-brand-200/80'
                            : 'bg-white/80 text-slate-700 border-white/90'
                        }`}
                      >
                        {d.icon === 'clock' ? (
                          <Clock className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                        ) : (
                          <Calendar className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        )}
                        <span className="text-slate-500">{d.label}:</span>
                        <span className="font-extrabold text-slate-900">{d.value}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup ringkasan"
                className="self-end sm:self-start p-1.5 rounded-full bg-white/70 hover:bg-white text-slate-400 hover:text-slate-700 border border-white/90 shadow-xs transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
