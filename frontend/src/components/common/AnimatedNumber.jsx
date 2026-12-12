import React, { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

/**
 * Smoothly counts up to a numeric value for dashboard KPI displays.
 */
export const AnimatedNumber = ({ value, duration = 0.8, formatter }) => {
  const numericValue = Number(value) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, numericValue, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [numericValue, duration]);

  return <>{formatter ? formatter(display) : display}</>;
};
