import React from 'react';

export const Select = ({
  label,
  id,
  options = [],
  error,
  icon: Icon,
  className = '',
  required = false,
  placeholder = '-- Pilih Opsi --',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-bold text-slate-700 tracking-tight mb-1.5">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <div className="relative rounded-2xl shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <select
          id={id}
          required={required}
          className={`block w-full rounded-2xl border text-sm transition-all duration-200 outline-none appearance-none ios-glass-input
            ${Icon ? 'pl-10' : 'pl-4'} pr-10 py-2.5
            ${error 
              ? '!border-rose-400 !bg-rose-50/40 text-rose-900' 
              : 'text-slate-900 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15'
            }
            ${className}
          `}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-slate-900">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 font-medium">{error}</p>}
    </div>
  );
};
