/**
 * Chess move validation and generation
 */

import {
  PIECE_TYPES,
  COLORS,
  isValidPosition,
  copyBoard,
} from '../data/chessData';

/**
 * Get all valid moves for a piece at given position
 * @param {Array} board - 8x8 board array
 * @param {number} row - Piece row
 * @param {number} col - Piece column
 * @param {string} turn - Current turn ('white' or 'black')
 * @returns {Array} Array of valid move positions {row, col}
 */
export function getValidMoves(board, row, col, turn) {
  const piece = board[row][col];

  // No piece at position
  if (!piece) return [];

  // Not this player's piece
  if (piece.color !== turn) return [];

  let moves = [];

  switch (piece.type) {
    case PIECE_TYPES.PAWN:
      moves = getPawnMoves(board, row, col, piece.color);
      break;
    case PIECE_TYPES.ROOK:
      moves = getRookMoves(board, row, col, piece.color);
      break;
    case PIECE_TYPES.KNIGHT:
      moves = getKnightMoves(board, row, col, piece.color);
      break;
    case PIECE_TYPES.BISHOP:
      moves = getBishopMoves(board, row, col, piece.color);
      break;
    case PIECE_TYPES.QUEEN:
      moves = getQueenMoves(board, row, col, piece.color);
      break;
    case PIECE_TYPES.KING:
      moves = getKingMoves(board, row, col, piece.color);
      break;
    default:
      moves = [];
  }

  // Filter out moves that would leave king in check
  moves = moves.filter((move) => {
    const testBoard = copyBoard(board);
    testBoard[move.row][move.col] = testBoard[row][col];
    testBoard[row][col] = null;
    return !isKingInCheck(testBoard, piece.color);
  });

  return moves;
}

/**
 * Get pawn moves
 */
function getPawnMoves(board, row, col, color) {
  const moves = [];
  const direction = color === COLORS.WHITE ? -1 : 1;
  const startRow = color === COLORS.WHITE ? 6 : 1;

  // Forward move
  const nextRow = row + direction;
  if (isValidPosition(nextRow, col) && !board[nextRow][col]) {
    moves.push({ row: nextRow, col });

    // Double move from start
    if (row === startRow) {
      const doubleRow = row + 2 * direction;
      if (!board[doubleRow][col]) {
        moves.push({ row: doubleRow, col });
      }
    }
  }

  // Captures (diagonal)
  for (const dcol of [-1, 1]) {
    const captureRow = row + direction;
    const captureCol = col + dcol;
    if (isValidPosition(captureRow, captureCol)) {
      const target = board[captureRow][captureCol];
      if (target && target.color !== color) {
        moves.push({ row: captureRow, col: captureCol });
      }
    }
  }

  return moves;
}

/**
 * Get rook moves (horizontal and vertical)
 */
function getRookMoves(board, row, col, color) {
  const moves = [];
  const directions = [
    [-1, 0], // up
    [1, 0],  // down
    [0, -1], // left
    [0, 1],  // right
  ];

  for (const [dr, dc] of directions) {
    for (let i = 1; i < 8; i++) {
      const newRow = row + dr * i;
      const newCol = col + dc * i;

      if (!isValidPosition(newRow, newCol)) break;

      const target = board[newRow][newCol];
      if (!target) {
        moves.push({ row: newRow, col: newCol });
      } else if (target.color !== color) {
        moves.push({ row: newRow, col: newCol });
        break;
      } else {
        break;
      }
    }
  }

  return moves;
}

/**
 * Get knight moves (L-shaped)
 */
function getKnightMoves(board, row, col, color) {
  const moves = [];
  const offsets = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ];

  for (const [dr, dc] of offsets) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (isValidPosition(newRow, newCol)) {
      const target = board[newRow][newCol];
      if (!target || target.color !== color) {
        moves.push({ row: newRow, col: newCol });
      }
    }
  }

  return moves;
}

/**
 * Get bishop moves (diagonals)
 */
function getBishopMoves(board, row, col, color) {
  const moves = [];
  const directions = [
    [-1, -1], // up-left
    [-1, 1],  // up-right
    [1, -1],  // down-left
    [1, 1],   // down-right
  ];

  for (const [dr, dc] of directions) {
    for (let i = 1; i < 8; i++) {
      const newRow = row + dr * i;
      const newCol = col + dc * i;

      if (!isValidPosition(newRow, newCol)) break;

      const target = board[newRow][newCol];
      if (!target) {
        moves.push({ row: newRow, col: newCol });
      } else if (target.color !== color) {
        moves.push({ row: newRow, col: newCol });
        break;
      } else {
        break;
      }
    }
  }

  return moves;
}

/**
 * Get queen moves (rook + bishop)
 */
function getQueenMoves(board, row, col, color) {
  return [
    ...getRookMoves(board, row, col, color),
    ...getBishopMoves(board, row, col, color),
  ];
}

/**
 * Get king moves (one square in any direction)
 */
function getKingMoves(board, row, col, color) {
  const moves = [];
  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (isValidPosition(newRow, newCol)) {
      const target = board[newRow][newCol];
      if (!target || target.color !== color) {
        moves.push({ row: newRow, col: newCol });
      }
    }
  }

  return moves;
}

/**
 * Find king position on board
 */
function findKing(board, color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.type === PIECE_TYPES.KING && piece.color === color) {
        return { row, col };
      }
    }
  }
  return null;
}

/**
 * Check if a square is attacked by opponent
 */
function isSquareAttacked(board, row, col, byColor) {
  // Check all opponent pieces to see if they can attack this square
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece || piece.color !== byColor) continue;

      // Get moves for this piece (without checking for check)
      const moves = getMovesWithoutCheckValidation(board, r, c, piece.color);
      if (moves.some((m) => m.row === row && m.col === col)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Get moves without validating check (used for attack detection)
 */
function getMovesWithoutCheckValidation(board, row, col, color) {
  const piece = board[row][col];
  if (!piece) return [];

  switch (piece.type) {
    case PIECE_TYPES.PAWN:
      return getPawnMoves(board, row, col, color);
    case PIECE_TYPES.ROOK:
      return getRookMoves(board, row, col, color);
    case PIECE_TYPES.KNIGHT:
      return getKnightMoves(board, row, col, color);
    case PIECE_TYPES.BISHOP:
      return getBishopMoves(board, row, col, color);
    case PIECE_TYPES.QUEEN:
      return getQueenMoves(board, row, col, color);
    case PIECE_TYPES.KING:
      return getKingMoves(board, row, col, color);
    default:
      return [];
  }
}

/**
 * Check if king is in check
 */
export function isKingInCheck(board, color) {
  const king = findKing(board, color);
  if (!king) return false;

  const opponentColor = color === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
  return isSquareAttacked(board, king.row, king.col, opponentColor);
}

/**
 * Check if player has any legal moves
 */
export function hasLegalMoves(board, color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, row, col, color);
        if (moves.length > 0) {
          return true;
        }
      }
    }
  }
  return false;
}

/**
 * Determine game status
 */
export function getGameStatus(board, turn) {
  const inCheck = isKingInCheck(board, turn);
  const hasLegal = hasLegalMoves(board, turn);

  if (!hasLegal) {
    if (inCheck) {
      return 'checkmate';
    }
    return 'stalemate';
  }

  if (inCheck) {
    return 'check';
  }

  return 'active';
}
