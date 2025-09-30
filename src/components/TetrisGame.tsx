'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameCanvas from '@/components/GameCanvas';
import GameInfo from '@/components/GameInfo';
import VirtualControls from '@/components/VirtualControls';
import useGameLogic from '@/hooks/useGameLogic';
import useKeyboardControls, { GameAction } from '@/hooks/useKeyboardControls';

const TetrisGame: React.FC = () => {
  const { gameState, actions } = useGameLogic();

  const handleAction = (action: GameAction) => {
    switch (action) {
      case 'moveLeft':
        actions.movePiece(-1, 0);
        break;
      case 'moveRight':
        actions.movePiece(1, 0);
        break;
      case 'moveDown':
        actions.movePiece(0, 1);
        break;
      case 'rotate':
        actions.rotatePiece();
        break;
      case 'hardDrop':
        actions.hardDrop();
        break;
      case 'pause':
        actions.togglePause();
        break;
    }
  };

  useKeyboardControls({
    onAction: handleAction,
    isGameActive: gameState.isStarted && !gameState.gameOver
  });

  useEffect(() => {
    actions.initializeGame();
  }, [actions.initializeGame]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern bg-repeat"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            俄罗斯方块
          </h1>
          <p className="text-xl text-gray-300">经典益智游戏</p>
        </motion.div>

        {/* Game Container */}
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          {/* Game Board */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-black/30 p-6 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl">
              <GameCanvas
                board={gameState.board}
                currentPiece={gameState.currentPiece}
                className="mx-auto"
              />
            </div>

            {/* Mobile Controls */}
            <motion.div
              className="mt-6 lg:hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <VirtualControls onAction={handleAction} />
            </motion.div>
          </motion.div>

          {/* Game Info */}
          <motion.div
            className="w-full lg:w-80"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <GameInfo
              score={gameState.score}
              level={gameState.level}
              lines={gameState.lines}
              nextPiece={gameState.nextPiece}
              isGameOver={gameState.gameOver}
              isPaused={gameState.isPaused}
              onReset={actions.startGame}
              onPause={actions.togglePause}
            />
          </motion.div>
        </div>

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameState.gameOver && (
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 text-center max-w-md mx-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-6xl mb-4">🎮</div>
                <h2 className="text-3xl font-bold text-white mb-4">游戏结束</h2>
                <div className="text-gray-300 mb-6 space-y-2">
                  <div className="text-lg">最终分数: <span className="text-yellow-400 font-mono">{gameState.score.toLocaleString()}</span></div>
                  <div>等级: <span className="text-blue-400 font-mono">{gameState.level}</span></div>
                  <div>消除行数: <span className="text-green-400 font-mono">{gameState.lines}</span></div>
                </div>
                <motion.button
                  onClick={actions.startGame}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg text-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  再玩一次
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Game Overlay */}
        <AnimatePresence>
          {!gameState.isStarted && !gameState.gameOver && (
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 text-center max-w-md mx-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-6xl mb-4">🎮</div>
                <h2 className="text-3xl font-bold text-white mb-4">俄罗斯方块</h2>
                <div className="text-gray-300 mb-6 space-y-2">
                  <div>使用方向键控制方块移动</div>
                  <div>↑ 或 空格键旋转方块</div>
                  <div>↓ 加速下降</div>
                  <div>Enter 硬降</div>
                  <div>P 暂停游戏</div>
                </div>
                <motion.button
                  onClick={actions.startGame}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg text-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  开始游戏
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause Overlay */}
        <AnimatePresence>
          {gameState.isPaused && !gameState.gameOver && (
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-6xl mb-4">⏸️</div>
                <h2 className="text-3xl font-bold text-white mb-4">游戏暂停</h2>
                <p className="text-gray-300 mb-6">点击继续按钮或按P键恢复游戏</p>
                <motion.button
                  onClick={actions.togglePause}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg text-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  继续游戏
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TetrisGame;