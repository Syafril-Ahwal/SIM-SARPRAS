import React from 'react';
import { motion } from 'framer-motion';

/**
 * Shared animated liquid aurora backdrop & floating glass bubbles
 * used across Auth pages and the main application Layout.
 */
export const LiquidAuroraBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 print:hidden">
      {/* Vivid Moving Liquid Aurora Blobs */}
      <motion.div
        animate={{ x: [0, 90, -40, 0], y: [0, 60, -35, 0], scale: [1, 1.18, 0.92, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 -left-16 w-[460px] h-[460px] rounded-full bg-gradient-to-tr from-indigo-500/40 via-blue-400/30 to-cyan-300/35 blur-[65px]"
      />
      <motion.div
        animate={{ x: [0, -85, 45, 0], y: [0, -55, 40, 0], scale: [1, 0.9, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-fuchsia-500/35 via-purple-500/30 to-indigo-400/30 blur-[70px]"
      />
      <motion.div
        animate={{ x: [0, 65, -50, 0], y: [0, -45, 30, 0], scale: [0.95, 1.15, 0.98, 0.95] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 left-1/3 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-sky-400/40 via-teal-300/30 to-indigo-400/30 blur-[70px]"
      />
      <motion.div
        animate={{ x: [0, -40, 50, 0], y: [0, 45, -25, 0], rotate: [0, 90, 180, 360] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-gradient-to-r from-pink-400/25 via-purple-400/25 to-indigo-400/25 blur-[60px]"
      />

      {/* Floating Frosted Glass Bubbles */}
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 12, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-[14%] left-[8%] w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-md border border-white/75 shadow-lg"
      />
      <motion.div
        animate={{ y: [0, 22, 0], x: [0, -14, 0], rotate: [0, -20, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute bottom-[18%] right-[7%] w-20 h-20 rounded-full bg-white/25 backdrop-blur-md border border-white/75 shadow-lg"
      />
      <motion.div
        animate={{ y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-[18%] right-[12%] w-11 h-11 rounded-xl bg-white/35 backdrop-blur-md border border-white/80 shadow-md"
      />
    </div>
  );
};
