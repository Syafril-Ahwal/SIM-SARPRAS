import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  onClick,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-bold tracking-tight transition-all duration-200 rounded-2xl focus:outline-none focus:ring-4 disabled:opacity-40 disabled:cursor-not-allowed select-none active:scale-[0.97] ios-btn-sheen';

  const variants = {
    primary: 'bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-brand-500/25 hover:shadow-lg hover:shadow-brand-500/35 border border-white/20 focus:ring-brand-500/20',
    secondary: 'bg-white/70 hover:bg-white/90 text-slate-800 border border-white/80 shadow-sm backdrop-blur-xl focus:ring-slate-400/20',
    outline: 'bg-white/40 hover:bg-white/70 text-slate-700 border border-slate-200/80 backdrop-blur-md focus:ring-brand-500/20',
    glass: 'bg-white/25 hover:bg-white/40 text-white border border-white/30 backdrop-blur-xl shadow-glass focus:ring-white/20',
    danger: 'bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-md shadow-rose-500/25 hover:shadow-lg hover:shadow-rose-500/35 border border-white/20 focus:ring-rose-500/20',
    ghost: 'text-slate-600 hover:text-slate-900 hover:bg-white/50 backdrop-blur-md focus:ring-slate-300/20',
    success: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 border border-white/20 focus:ring-emerald-500/20',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 rounded-xl',
    md: 'text-xs sm:text-sm px-4.5 py-2.5 gap-2 rounded-2xl',
    lg: 'text-sm sm:text-base px-5.5 py-3 gap-2.5 rounded-2xl',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.96 }}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : Icon ? (
        <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
      ) : null}
      {children}
    </motion.button>
  );
};
