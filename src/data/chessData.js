/**
 * Chess game data and constants
 */

// Piece types
export const PIECE_TYPES = {
  PAWN: 'pawn',
  ROOK: 'rook',
  KNIGHT: 'knight',
  BISHOP: 'bishop',
  QUEEN: 'queen',
  KING: 'king',
};

// Colors
export const COLORS = {
  WHITE: 'white',
  BLACK: 'black',
};

// Piece values for evaluation
export const PIECE_VALUES = {
  pawn: 1,
  knight: 3,
  bishop: 3,
  rook: 5,
  queen: 9,
  king: 0, // King is invaluable
};

// Unicode chess symbols
export const PIECE_SYMBOLS = {
  white: {
    pawn: '♙',
    rook: '♖',
    knight: '♘',
    bishop: '♗',
    queen: '♕',
    king: '♔',
  },
  black: {
    pawn: '♟',
    rook: '♜',
    knight: '♞',
    bishop: '♝',
    queen: '♛',
    king: '♚',
  },
};

/**
 * Create initial chess board setup
 * Returns 8x8 array with pieces in starting positions
 */
export function createInitialBoard() {
  const board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null));

  // Helper to place piece
  const placePiece = (row, col, type, color) => {
    board[row][col] = { type, color, moved: false };
  };

  // Black pieces (top)
  placePiece(0, 0, PIECE_TYPES.ROOK, COLORS.BLACK);
  placePiece(0, 1, PIECE_TYPES.KNIGHT, COLORS.BLACK);
  placePiece(0, 2, PIECE_TYPES.BISHOP, COLORS.BLACK);
  placePiece(0, 3, PIECE_TYPES.QUEEN, COLORS.BLACK);
  placePiece(0, 4, PIECE_TYPES.KING, COLORS.BLACK);
  placePiece(0, 5, PIECE_TYPES.BISHOP, COLORS.BLACK);
  placePiece(0, 6, PIECE_TYPES.KNIGHT, COLORS.BLACK);
  placePiece(0, 7, PIECE_TYPES.ROOK, COLORS.BLACK);

  // Black pawns
  for (let col = 0; col < 8; col++) {
    placePiece(1, col, PIECE_TYPES.PAWN, COLORS.BLACK);
  }

  // White pawns
  for (let col = 0; col < 8; col++) {
    placePiece(6, col, PIECE_TYPES.PAWN, COLORS.WHITE);
  }

  // White pieces (bottom)
  placePiece(7, 0, PIECE_TYPES.ROOK, COLORS.WHITE);
  placePiece(7, 1, PIECE_TYPES.KNIGHT, COLORS.WHITE);
  placePiece(7, 2, PIECE_TYPES.BISHOP, COLORS.WHITE);
  placePiece(7, 3, PIECE_TYPES.QUEEN, COLORS.WHITE);
  placePiece(7, 4, PIECE_TYPES.KING, COLORS.WHITE);
  placePiece(7, 5, PIECE_TYPES.BISHOP, COLORS.WHITE);
  placePiece(7, 6, PIECE_TYPES.KNIGHT, COLORS.WHITE);
  placePiece(7, 7, PIECE_TYPES.ROOK, COLORS.WHITE);

  return board;
}

/**
 * Convert board position to algebraic notation
 * @param {number} row - Row index (0-7)
 * @param {number} col - Column index (0-7)
 * @returns {string} Algebraic notation (e.g., "e4")
 */
export function positionToNotation(row, col) {
  const files = 'abcdefgh';
  const ranks = '87654321';
  return files[col] + ranks[row];
}

/**
 * Convert algebraic notation to board position
 * @param {string} notation - Algebraic notation (e.g., "e4")
 * @returns {object} Position object {row, col}
 */
export function notationToPosition(notation) {
  const files = 'abcdefgh';
  const ranks = '87654321';
  const col = files.indexOf(notation[0]);
  const row = ranks.indexOf(notation[1]);
  return { row, col };
}

/**
 * Check if position is within board bounds
 */
export function isValidPosition(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

/**
 * Deep copy a board
 */
export function copyBoard(board) {
  return board.map((row) =>
    row.map((piece) => (piece ? { ...piece } : null))
  );
}
