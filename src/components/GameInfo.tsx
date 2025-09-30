'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TetrisPiece, CELL_SIZE } from '@/types/tetris';

interface GameInfoProps {
  score: number;
  level: number;
  lines: number;
  nextPiece: TetrisPiece | null;
  isGameOver: boolean;
  isPaused: boolean;
  onReset: () => void;
  onPause: () => void;
}

const GameInfo: React.FC<GameInfoProps> = ({
  score,
  level,
  lines,
  nextPiece,
  isGameOver,
  isPaused,
  onReset,
  onPause
}) => {
  const NextPiecePreview = () => {
    if (!nextPiece) return null;

    return (
      <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
        <h3 className="text-white text-sm font-semibold mb-2">下一个</h3>
        <div className="flex justify-center">
          <canvas
            width={4 * (CELL_SIZE * 0.6)}
            height={4 * (CELL_SIZE * 0.6)}
            ref={(canvas) => {
              if (canvas && nextPiece) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                  ctx.clearRect(0, 0, canvas.width, canvas.height);
                  ctx.fillStyle = nextPiece.color;
                  
                  const cellSize = CELL_SIZE * 0.6;
                  for (let y = 0; y < nextPiece.shape.length; y++) {
                    for (let x = 0; x < nextPiece.shape[y].length; x++) {
                      if (nextPiece.shape[y][x]) {
                        ctx.fillRect(x * cellSize, y * cellSize, cellSize - 1, cellSize - 1);
                      }
                    }
                  }
                }
              }
            }}
            className="rounded"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-700">
      {/* Score Section */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold text-white mb-2">分数</h2>
        <motion.div 
          className="text-4xl font-mono text-yellow-400"
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {score.toLocaleString()}
        </motion.div>
      </motion.div>

      {/* Level & Lines */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-gray-300 mb-1">等级</h3>
          <div className="text-2xl font-mono text-blue-400">{level}</div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-300 mb-1">行数</h3>
          <div className="text-2xl font-mono text-green-400">{lines}</div>
        </motion.div>
      </div>

      {/* Next Piece */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <NextPiecePreview />
      </motion.div>

      {/* Controls */}
      <div className="space-y-3">
        <motion.button
          onClick={onPause}
          disabled={isGameOver}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isPaused ? '继续' : '暂停'}
        </motion.button>

        <motion.button
          onClick={onReset}
          className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          重新开始
        </motion.button>
      </div>

      {/* Game Status */}
      {isGameOver && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 bg-red-900 border border-red-700 rounded-lg p-4 text-center"
        >
          <h3 className="text-red-200 font-bold text-lg">游戏结束!</h3>
          <p className="text-red-300 text-sm mt-1">点击重新开始继续游戏</p>
        </motion.div>
      )}

      {isPaused && !isGameOver && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 bg-yellow-900 border border-yellow-700 rounded-lg p-4 text-center"
        >
          <h3 className="text-yellow-200 font-bold text-lg">游戏暂停</h3>
          <p className="text-yellow-300 text-sm mt-1">点击继续或按P键恢复</p>
        </motion.div>
      )}

      {/* Instructions */}
      <motion.div
        className="mt-6 text-xs text-gray-400 space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="font-semibold text-gray-300 mb-2">键盘控制:</div>
        <div>← → 移动</div>
        <div>↑ 旋转</div>
        <div>↓ 加速下降</div>
        <div>Enter 硬降</div>
        <div>P 暂停</div>
      </motion.div>
    </div>
  );
};

export default GameInfo;