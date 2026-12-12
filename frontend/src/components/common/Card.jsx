import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } } : {}}
      className={`ios-glass-card rounded-[28px] p-5 sm:p-6 relative overflow-hidden transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Diagonal Glass Refraction Gloss + Top Highlight */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 38%, transparent 38.5%, transparent 100%)',
        }}
      />
      <div className="absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
      <div className="relative z-10 flex flex-col h-full">{children}</div>
    </motion.div>
  );
};
