import { 
  TetrisPiece, 
  TetrominoType, 
  TETROMINO_SHAPES, 
  TETROMINO_COLORS, 
  BOARD_WIDTH, 
  BOARD_HEIGHT 
} from '@/types/tetris';

export const createEmptyBoard = (): (string | null)[][] => {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null));
};

export const getRandomTetromino = (): TetrisPiece => {
  const types: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  return {
    shape: TETROMINO_SHAPES[type],
    color: TETROMINO_COLORS[type],
    x: Math.floor(BOARD_WIDTH / 2) - Math.floor(TETROMINO_SHAPES[type][0].length / 2),
    y: 0,
    rotation: 0
  };
};

export const rotatePiece = (piece: TetrisPiece): TetrisPiece => {
  const rotated = piece.shape[0].map((_, index) =>
    piece.shape.map(row => row[index]).reverse()
  );
  
  return {
    ...piece,
    shape: rotated,
    rotation: (piece.rotation + 90) % 360
  };
};

export const isValidMove = (
  board: (string | null)[][],
  piece: TetrisPiece,
  deltaX: number = 0,
  deltaY: number = 0
): boolean => {
  const newX = piece.x + deltaX;
  const newY = piece.y + deltaY;

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardX = newX + x;
        const boardY = newY + y;

        if (
          boardX < 0 ||
          boardX >= BOARD_WIDTH ||
          boardY >= BOARD_HEIGHT ||
          (boardY >= 0 && board[boardY][boardX])
        ) {
          return false;
        }
      }
    }
  }
  return true;
};

export const placePiece = (
  board: (string | null)[][],
  piece: TetrisPiece
): (string | null)[][] => {
  const newBoard = board.map(row => [...row]);

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardY = piece.y + y;
        const boardX = piece.x + x;
        if (boardY >= 0) {
          newBoard[boardY][boardX] = piece.color;
        }
      }
    }
  }

  return newBoard;
};

export const clearLines = (board: (string | null)[][]): {
  newBoard: (string | null)[][];
  linesCleared: number;
} => {
  const fullLines: number[] = [];

  for (let y = 0; y < BOARD_HEIGHT; y++) {
    if (board[y].every(cell => cell !== null)) {
      fullLines.push(y);
    }
  }

  let newBoard = [...board];
  for (const lineIndex of fullLines.reverse()) {
    newBoard.splice(lineIndex, 1);
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }

  return {
    newBoard,
    linesCleared: fullLines.length
  };
};

export const calculateScore = (linesCleared: number, level: number): number => {
  const baseScores = [0, 40, 100, 300, 1200];
  return baseScores[linesCleared] * (level + 1);
};

export const calculateLevel = (lines: number): number => {
  return Math.floor(lines / 10);
};

export const getDropInterval = (level: number): number => {
  return Math.max(50, 1000 - level * 50);
};