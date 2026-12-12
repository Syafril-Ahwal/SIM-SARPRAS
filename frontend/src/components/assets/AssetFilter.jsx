import React from 'react';
import { motion } from 'framer-motion';
import { Search, RotateCcw } from 'lucide-react';
import { Button } from '../common/Button';

export const AssetFilter = ({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  selectedCondition,
  setSelectedCondition,
  selectedType = '',
  setSelectedType,
  categories = [],
  locations = [],
  onReset,
}) => {
  return (
    <div className="ios-glass-card rounded-[28px] p-4.5 mb-6 border border-white/80 shadow-ios-card space-y-3">
      {/* Type Filter Segmented Pills */}
      {setSelectedType && (
        <div className="flex flex-wrap items-center gap-1.5 bg-white/45 backdrop-blur-md p-1 rounded-2xl border border-white/70 w-fit">
          {[
            { key: '', label: 'Semua Tipe' },
            { key: 'sarana', label: 'Sarana (Barang)' },
            { key: 'prasarana', label: 'Prasarana (Ruang)' },
          ].map((tab) => {
            const active = selectedType === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedType(tab.key)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors duration-200 select-none ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="assetTypeFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Search Input */}
        <div className="lg:col-span-2 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama aset, kode inventaris, merk..."
            className="w-full pl-10 pr-4 py-2.5 ios-glass-input rounded-2xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>

        {/* Category Dropdown */}
        <div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 ios-glass-input rounded-2xl text-xs sm:text-sm text-slate-800 outline-none cursor-pointer"
          >
            <option value="" className="bg-white">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id} className="bg-white">{c.name}</option>
            ))}
          </select>
        </div>

        {/* Location Dropdown */}
        <div>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 ios-glass-input rounded-2xl text-xs sm:text-sm text-slate-800 outline-none cursor-pointer"
          >
            <option value="" className="bg-white">Semua Ruangan</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id} className="bg-white">{l.name}</option>
            ))}
          </select>
        </div>

        {/* Reset Filter Button */}
        <div className="flex gap-2">
          <select
            value={selectedCondition}
            onChange={(e) => setSelectedCondition(e.target.value)}
            className="w-full px-3.5 py-2.5 ios-glass-input rounded-2xl text-xs sm:text-sm text-slate-800 outline-none cursor-pointer"
          >
            <option value="" className="bg-white">Semua Kondisi</option>
            <option value="baik" className="bg-white">Kondisi Baik</option>
            <option value="rusak_ringan" className="bg-white">Rusak Ringan</option>
            <option value="rusak_berat" className="bg-white">Rusak Berat</option>
          </select>

          <Button
            variant="secondary"
            size="md"
            onClick={onReset}
            title="Reset Filter"
            className="flex-shrink-0 !px-3.5 !rounded-2xl"
          >
            <RotateCcw className="w-4 h-4 text-slate-600" />
          </Button>
        </div>
      </div>
    </div>
  );
};
