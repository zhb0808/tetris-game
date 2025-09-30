'use client';

import { useEffect, useCallback } from 'react';

export type GameAction = 'moveLeft' | 'moveRight' | 'moveDown' | 'rotate' | 'hardDrop' | 'pause';

interface UseKeyboardControlsProps {
  onAction: (action: GameAction) => void;
  isGameActive: boolean;
}

const useKeyboardControls = ({ onAction, isGameActive }: UseKeyboardControlsProps) => {
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (!isGameActive) return;

    switch (event.code) {
      case 'ArrowLeft':
        event.preventDefault();
        onAction('moveLeft');
        break;
      case 'ArrowRight':
        event.preventDefault();
        onAction('moveRight');
        break;
      case 'ArrowDown':
        event.preventDefault();
        onAction('moveDown');
        break;
      case 'ArrowUp':
      case 'Space':
        event.preventDefault();
        onAction('rotate');
        break;
      case 'Enter':
        event.preventDefault();
        onAction('hardDrop');
        break;
      case 'KeyP':
      case 'Escape':
        event.preventDefault();
        onAction('pause');
        break;
    }
  }, [onAction, isGameActive]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);
};

export default useKeyboardControls;