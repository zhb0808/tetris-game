'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { GameState, TetrisPiece } from '@/types/tetris';
import {
  createEmptyBoard,
  getRandomTetromino,
  rotatePiece,
  isValidMove,
  placePiece,
  clearLines,
  calculateScore,
  calculateLevel,
  getDropInterval
} from '@/utils/tetris';

const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 0,
    lines: 0,
    gameOver: false,
    isPaused: false,
    isStarted: false
  });

  const dropTimeRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const animationIdRef = useRef<number | null>(null);

  const startGame = useCallback(() => {
    const firstPiece = getRandomTetromino();
    const secondPiece = getRandomTetromino();
    
    setGameState({
      board: createEmptyBoard(),
      currentPiece: firstPiece,
      nextPiece: secondPiece,
      score: 0,
      level: 0,
      lines: 0,
      gameOver: false,
      isPaused: false,
      isStarted: true
    });
  }, []);

  const initializeGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPiece: null,
      nextPiece: null,
      score: 0,
      level: 0,
      lines: 0,
      gameOver: false,
      isPaused: false,
      isStarted: false
    });
  }, []);

  const movePiece = useCallback((deltaX: number, deltaY: number) => {
    setGameState(prev => {
      if (!prev.isStarted || !prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      if (isValidMove(prev.board, prev.currentPiece, deltaX, deltaY)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            x: prev.currentPiece.x + deltaX,
            y: prev.currentPiece.y + deltaY
          }
        };
      }

      return prev;
    });
  }, []);

  const rotatePieceHandler = useCallback(() => {
    setGameState(prev => {
      if (!prev.isStarted || !prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      const rotated = rotatePiece(prev.currentPiece);
      if (isValidMove(prev.board, rotated)) {
        return {
          ...prev,
          currentPiece: rotated
        };
      }

      return prev;
    });
  }, []);

  const hardDrop = useCallback(() => {
    setGameState(prev => {
      if (!prev.isStarted || !prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      let piece = { ...prev.currentPiece };
      while (isValidMove(prev.board, piece, 0, 1)) {
        piece.y += 1;
      }

      return {
        ...prev,
        currentPiece: piece
      };
    });
  }, []);

  const dropPiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.isStarted || !prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      if (isValidMove(prev.board, prev.currentPiece, 0, 1)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            y: prev.currentPiece.y + 1
          }
        };
      } else {
        // Place the piece
        const newBoard = placePiece(prev.board, prev.currentPiece);
        const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
        
        const newLines = prev.lines + linesCleared;
        const newLevel = calculateLevel(newLines);
        const newScore = prev.score + calculateScore(linesCleared, prev.level);

        const newPiece = prev.nextPiece || getRandomTetromino();
        const nextPiece = getRandomTetromino();

        // Check game over
        const gameOver = !isValidMove(clearedBoard, newPiece);

        return {
          ...prev,
          board: clearedBoard,
          currentPiece: gameOver ? null : newPiece,
          nextPiece: gameOver ? null : nextPiece,
          score: newScore,
          level: newLevel,
          lines: newLines,
          gameOver
        };
      }
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPaused: !prev.isPaused
    }));
  }, []);

  const resetGame = useCallback(() => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }
    lastTimeRef.current = 0;
    dropTimeRef.current = 0;
    initializeGame();
  }, [initializeGame]);

  // Game loop
  useEffect(() => {
    if (!gameState.isStarted || gameState.gameOver || gameState.isPaused || !gameState.currentPiece) {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
      return;
    }

    const gameLoop = (time: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = time;
      }

      const deltaTime = time - lastTimeRef.current;
      dropTimeRef.current += deltaTime;

      const dropInterval = getDropInterval(gameState.level);

      if (dropTimeRef.current > dropInterval) {
        dropPiece();
        dropTimeRef.current = 0;
      }

      lastTimeRef.current = time;
      animationIdRef.current = requestAnimationFrame(gameLoop);
    };

    animationIdRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
    };
  }, [gameState.isStarted, gameState.gameOver, gameState.isPaused, gameState.currentPiece, gameState.level]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  const actions = useMemo(() => ({
    initializeGame,
    startGame,
    movePiece,
    rotatePiece: rotatePieceHandler,
    hardDrop,
    dropPiece,
    togglePause,
    resetGame
  }), [initializeGame, startGame, movePiece, rotatePieceHandler, hardDrop, dropPiece, togglePause, resetGame]);

  return {
    gameState,
    actions
  };
};

export default useGameLogic;