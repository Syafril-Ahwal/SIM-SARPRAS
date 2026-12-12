import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'indigo',
  delay = 0,
  to,
}) => {
  const colorSchemes = {
    indigo: {
      gradient: 'from-brand-500 via-indigo-600 to-purple-600',
      shadow: 'shadow-brand-500/25',
      badge: 'bg-brand-500/15 text-brand-700 border-brand-400/30',
    },
    emerald: {
      gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
      shadow: 'shadow-emerald-500/25',
      badge: 'bg-emerald-500/15 text-emerald-700 border-emerald-400/30',
    },
    amber: {
      gradient: 'from-amber-500 via-orange-500 to-rose-500',
      shadow: 'shadow-amber-500/25',
      badge: 'bg-amber-500/15 text-amber-800 border-amber-400/30',
    },
    rose: {
      gradient: 'from-rose-500 via-pink-600 to-purple-600',
      shadow: 'shadow-rose-500/25',
      badge: 'bg-rose-500/15 text-rose-700 border-rose-400/30',
    },
    blue: {
      gradient: 'from-blue-500 via-sky-600 to-cyan-600',
      shadow: 'shadow-blue-500/25',
      badge: 'bg-blue-500/15 text-blue-700 border-blue-400/30',
    },
  };

  const scheme = colorSchemes[color] || colorSchemes.indigo;

  const cardInner = (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, scale: 1.02, transition: { type: 'spring', stiffness: 360, damping: 22 } }}
      whileTap={to ? { scale: 0.97 } : {}}
      className={`ios-glass-card rounded-[26px] p-5 sm:p-5.5 relative overflow-hidden group select-none h-full ${
        to ? 'cursor-pointer' : ''
      }`}
    >
      {/* Diagonal Glass Refraction Gloss */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0.10) 40%, transparent 40.5%, transparent 100%)',
        }}
      />
      {/* Top Specular White Highlight */}
      <div className="absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
      {/* Soft internal gradient refraction glow */}
      <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white/40 blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />
      {/* Diagonal glass sheen sweep on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-12 pointer-events-none" />

      <div className="flex items-start justify-between gap-3 relative z-10">
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none mt-0.5">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-1.5 font-medium">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-[20px] bg-gradient-to-tr ${scheme.gradient} ${scheme.shadow} shadow-lg border border-white/40 flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
          {Icon && <Icon className="w-6 h-6 drop-shadow-sm" />}
        </div>
      </div>

      {trend && (
        <div className="mt-3.5 pt-3 border-t border-white/60 flex items-center justify-between text-xs relative z-10">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold border backdrop-blur-md ${scheme.badge}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1 animate-pulse" />
            {trend}
          </span>
          {to ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400 group-hover:text-brand-600 transition-colors uppercase tracking-wider">
              Buka <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          ) : (
            <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Live</span>
          )}
        </div>
      )}
    </motion.div>
  );

  if (to) {
    return (
      <Link to={to} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-[26px]">
        {cardInner}
      </Link>
    );
  }

  return cardInner;
};
