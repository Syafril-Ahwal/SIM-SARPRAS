import React from 'react';
import { getStatusBadge, getConditionBadge } from '../../utils/formatters';

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-slate-500/10 text-slate-700 border-slate-300/40',
    primary: 'bg-brand-500/15 text-brand-700 border-brand-400/30',
    success: 'bg-emerald-500/15 text-emerald-700 border-emerald-400/30',
    warning: 'bg-amber-500/15 text-amber-800 border-amber-400/30',
    danger: 'bg-rose-500/15 text-rose-700 border-rose-400/30',
    info: 'bg-sky-500/15 text-sky-700 border-sky-400/30',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-xs ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const { label, bg } = getStatusBadge(status);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-xs ${bg}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80 animate-pulse" />
      {label}
    </span>
  );
};

export const ConditionBadge = ({ condition }) => {
  const { label, bg } = getConditionBadge(condition);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border backdrop-blur-md shadow-xs ${bg}`}>
      {label}
    </span>
  );
};
