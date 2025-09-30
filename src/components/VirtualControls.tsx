'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GameAction } from '@/hooks/useKeyboardControls';

interface VirtualControlsProps {
  onAction: (action: GameAction) => void;
  className?: string;
}

const VirtualControls: React.FC<VirtualControlsProps> = ({ onAction, className }) => {
  const buttonClass = `
    bg-gradient-to-br from-blue-500 to-purple-600 
    text-white font-bold py-3 px-4 rounded-xl 
    shadow-lg active:scale-95 transition-all duration-150
    select-none touch-manipulation
  `;

  const handleTouchStart = (action: GameAction) => (e: React.TouchEvent) => {
    e.preventDefault();
    onAction(action);
  };

  return (
    <div className={`grid grid-cols-3 gap-3 ${className}`}>
      {/* Left */}
      <motion.button
        className={buttonClass}
        onTouchStart={handleTouchStart('moveLeft')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        ←
      </motion.button>

      {/* Rotate */}
      <motion.button
        className={buttonClass}
        onTouchStart={handleTouchStart('rotate')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        ↻
      </motion.button>

      {/* Right */}
      <motion.button
        className={buttonClass}
        onTouchStart={handleTouchStart('moveRight')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        →
      </motion.button>

      {/* Down */}
      <motion.button
        className={`${buttonClass} col-start-2`}
        onTouchStart={handleTouchStart('moveDown')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        ↓
      </motion.button>

      {/* Hard Drop */}
      <motion.button
        className={`${buttonClass} col-span-2`}
        onTouchStart={handleTouchStart('hardDrop')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        硬降
      </motion.button>

      {/* Pause */}
      <motion.button
        className={`${buttonClass} bg-gradient-to-br from-orange-500 to-red-600`}
        onTouchStart={handleTouchStart('pause')}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        ⏸
      </motion.button>
    </div>
  );
};

export default VirtualControls;