/**
 * Chess Rules Engine
 * Handles all chess move validation, piece movement, and game state logic
 */

// Piece types
export const PIECE_TYPES = {
  PAWN: 'pawn',
  ROOK: 'rook',
  KNIGHT: 'knight',
  BISHOP: 'bishop',
  QUEEN: 'queen',
  KING: 'king',
}

// Colors
export const COLORS = {
  WHITE: 'white',
  BLACK: 'black',
}

// Piece values for evaluation
export const PIECE_VALUES = {
  pawn: 1,
  knight: 3,
  bishop: 3,
  rook: 5,
  queen: 9,
  king: 0, // King is invaluable
}

/**
 * Create initial chess board
 * @returns {Array} 8x8 board with pieces in starting position
 */
export function createInitialBoard() {
  const board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null))

  // Place pawns
  for (let col = 0; col < 8; col++) {
    board[1][col] = { type: PIECE_TYPES.PAWN, color: COLORS.BLACK, moved: false }
    board[6][col] = { type: PIECE_TYPES.PAWN, color: COLORS.WHITE, moved: false }
  }

  // Place back row pieces
  const backRowPieces = [
    PIECE_TYPES.ROOK,
    PIECE_TYPES.KNIGHT,
    PIECE_TYPES.BISHOP,
    PIECE_TYPES.QUEEN,
    PIECE_TYPES.KING,
    PIECE_TYPES.BISHOP,
    PIECE_TYPES.KNIGHT,
    PIECE_TYPES.ROOK,
  ]

  for (let col = 0; col < 8; col++) {
    board[0][col] = { type: backRowPieces[col], color: COLORS.BLACK, moved: false }
    board[7][col] = { type: backRowPieces[col], color: COLORS.WHITE, moved: false }
  }

  return board
}

/**
 * Check if position is within board bounds
 */
function isValidPosition(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8
}

/**
 * Get all valid moves for a piece at given position
 */
export function getValidMoves(board, row, col, turn) {
  const piece = board[row][col]
  if (!piece || piece.color !== turn) return []

  let moves = []

  switch (piece.type) {
    case PIECE_TYPES.PAWN:
      moves = getPawnMoves(board, row, col, piece.color)
      break
    case PIECE_TYPES.ROOK:
      moves = getRookMoves(board, row, col, piece.color)
      break
    case PIECE_TYPES.KNIGHT:
      moves = getKnightMoves(board, row, col, piece.color)
      break
    case PIECE_TYPES.BISHOP:
      moves = getBishopMoves(board, row, col, piece.color)
      break
    case PIECE_TYPES.QUEEN:
      moves = getQueenMoves(board, row, col, piece.color)
      break
    case PIECE_TYPES.KING:
      moves = getKingMoves(board, row, col, piece.color)
      break
  }

  // Filter out moves that would leave king in check
  return moves.filter((move) => !wouldBeInCheck(board, row, col, move.row, move.col, piece.color))
}

/**
 * Pawn moves
 */
function getPawnMoves(board, row, col, color) {
  const moves = []
  const direction = color === COLORS.WHITE ? -1 : 1
  const startRow = color === COLORS.WHITE ? 6 : 1

  // Forward move
  const forwardRow = row + direction
  if (isValidPosition(forwardRow, col) && !board[forwardRow][col]) {
    moves.push({ row: forwardRow, col })

    // Double move from start
    if (row === startRow) {
      const doubleRow = row + 2 * direction
      if (!board[doubleRow][col]) {
        moves.push({ row: doubleRow, col })
      }
    }
  }

  // Captures
  for (const colOffset of [-1, 1]) {
    const captureCol = col + colOffset
    const captureRow = row + direction
    if (isValidPosition(captureRow, captureCol)) {
      const target = board[captureRow][captureCol]
      if (target && target.color !== color) {
        moves.push({ row: captureRow, col: captureCol })
      }
    }
  }

  return moves
}

/**
 * Rook moves
 */
function getRookMoves(board, row, col, color) {
  const moves = []
  const directions = [
    [-1, 0], // up
    [1, 0], // down
    [0, -1], // left
    [0, 1], // right
  ]

  for (const [dRow, dCol] of directions) {
    for (let i = 1; i < 8; i++) {
      const newRow = row + dRow * i
      const newCol = col + dCol * i
      if (!isValidPosition(newRow, newCol)) break

      const target = board[newRow][newCol]
      if (!target) {
        moves.push({ row: newRow, col: newCol })
      } else {
        if (target.color !== color) {
          moves.push({ row: newRow, col: newCol })
        }
        break
      }
    }
  }

  return moves
}

/**
 * Knight moves
 */
function getKnightMoves(board, row, col, color) {
  const moves = []
  const offsets = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ]

  for (const [dRow, dCol] of offsets) {
    const newRow = row + dRow
    const newCol = col + dCol
    if (isValidPosition(newRow, newCol)) {
      const target = board[newRow][newCol]
      if (!target || target.color !== color) {
        moves.push({ row: newRow, col: newCol })
      }
    }
  }

  return moves
}

/**
 * Bishop moves
 */
function getBishopMoves(board, row, col, color) {
  const moves = []
  const directions = [
    [-1, -1], // up-left
    [-1, 1], // up-right
    [1, -1], // down-left
    [1, 1], // down-right
  ]

  for (const [dRow, dCol] of directions) {
    for (let i = 1; i < 8; i++) {
      const newRow = row + dRow * i
      const newCol = col + dCol * i
      if (!isValidPosition(newRow, newCol)) break

      const target = board[newRow][newCol]
      if (!target) {
        moves.push({ row: newRow, col: newCol })
      } else {
        if (target.color !== color) {
          moves.push({ row: newRow, col: newCol })
        }
        break
      }
    }
  }

  return moves
}

/**
 * Queen moves (combination of rook and bishop)
 */
function getQueenMoves(board, row, col, color) {
  return [...getRookMoves(board, row, col, color), ...getBishopMoves(board, row, col, color)]
}

/**
 * King moves
 */
function getKingMoves(board, row, col, color) {
  const moves = []
  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ]

  for (const [dRow, dCol] of directions) {
    const newRow = row + dRow
    const newCol = col + dCol
    if (isValidPosition(newRow, newCol)) {
      const target = board[newRow][newCol]
      if (!target || target.color !== color) {
        moves.push({ row: newRow, col: newCol })
      }
    }
  }

  return moves
}

/**
 * Find king position
 */
function findKing(board, color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece && piece.type === PIECE_TYPES.KING && piece.color === color) {
        return { row, col }
      }
    }
  }
  return null
}

/**
 * Check if a square is under attack by opponent
 */
function isSquareUnderAttack(board, row, col, byColor) {
  // Check all opponent pieces to see if they can attack this square
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c]
      if (piece && piece.color === byColor) {
        const moves = getValidMovesWithoutCheckFilter(board, r, c, piece.color)
        if (moves.some((m) => m.row === row && m.col === col)) {
          return true
        }
      }
    }
  }
  return false
}

/**
 * Get valid moves without checking for check (to avoid infinite recursion)
 */
function getValidMovesWithoutCheckFilter(board, row, col, color) {
  const piece = board[row][col]
  if (!piece || piece.color !== color) return []

  let moves = []

  switch (piece.type) {
    case PIECE_TYPES.PAWN:
      moves = getPawnMoves(board, row, col, color)
      break
    case PIECE_TYPES.ROOK:
      moves = getRookMoves(board, row, col, color)
      break
    case PIECE_TYPES.KNIGHT:
      moves = getKnightMoves(board, row, col, color)
      break
    case PIECE_TYPES.BISHOP:
      moves = getBishopMoves(board, row, col, color)
      break
    case PIECE_TYPES.QUEEN:
      moves = getQueenMoves(board, row, col, color)
      break
    case PIECE_TYPES.KING:
      moves = getKingMoves(board, row, col, color)
      break
  }

  return moves
}

/**
 * Check if move would leave king in check
 */
function wouldBeInCheck(board, fromRow, fromCol, toRow, toCol, color) {
  // Make the move on a copy
  const testBoard = board.map((row) => [...row])
  const piece = testBoard[fromRow][fromCol]
  testBoard[toRow][toCol] = piece
  testBoard[fromRow][fromCol] = null

  // Find king position after move
  const kingPos = findKing(testBoard, color)
  if (!kingPos) return true // King not found (shouldn't happen)

  // Check if king is under attack
  const opponentColor = color === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE
  return isSquareUnderAttack(testBoard, kingPos.row, kingPos.col, opponentColor)
}

/**
 * Check if player is in check
 */
export function isInCheck(board, color) {
  const kingPos = findKing(board, color)
  if (!kingPos) return false

  const opponentColor = color === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE
  return isSquareUnderAttack(board, kingPos.row, kingPos.col, opponentColor)
}

/**
 * Check if player has any legal moves
 */
export function hasLegalMoves(board, color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece && piece.color === color) {
        const moves = getValidMoves(board, row, col, color)
        if (moves.length > 0) {
          return true
        }
      }
    }
  }
  return false
}

/**
 * Check game status
 */
export function getGameStatus(board, turn) {
  const inCheck = isInCheck(board, turn)
  const hasLegals = hasLegalMoves(board, turn)

  if (!hasLegals) {
    if (inCheck) {
      return 'checkmate'
    } else {
      return 'stalemate'
    }
  }

  if (inCheck) {
    return 'check'
  }

  return 'active'
}

/**
 * Execute a move
 */
export function executeMove(board, fromRow, fromCol, toRow, toCol) {
  const newBoard = board.map((row) => [...row])
  const piece = { ...newBoard[fromRow][fromCol] }

  if (!piece) return null

  // Handle pawn promotion
  let promotion = null
  if (piece.type === PIECE_TYPES.PAWN) {
    if ((piece.color === COLORS.WHITE && toRow === 0) || (piece.color === COLORS.BLACK && toRow === 7)) {
      promotion = PIECE_TYPES.QUEEN // Auto-promote to queen
      piece.type = PIECE_TYPES.QUEEN
    }
    piece.moved = true
  }

  // Mark piece as moved
  if (piece.type === PIECE_TYPES.ROOK || piece.type === PIECE_TYPES.KING) {
    piece.moved = true
  }

  // Capture
  const captured = newBoard[toRow][toCol]

  // Move piece
  newBoard[toRow][toCol] = piece
  newBoard[fromRow][fromCol] = null

  return {
    board: newBoard,
    captured,
    promotion,
  }
}

/**
 * Convert position to algebraic notation
 */
export function positionToNotation(row, col) {
  const file = String.fromCharCode(97 + col) // a-h
  const rank = 8 - row // 8-1
  return `${file}${rank}`
}

/**
 * Convert move to algebraic notation
 */
export function moveToNotation(board, fromRow, fromCol, toRow, toCol) {
  const piece = board[fromRow][fromCol]
  if (!piece) return ''

  const toNotation = positionToNotation(toRow, toCol)

  // Pawn moves just show destination
  if (piece.type === PIECE_TYPES.PAWN) {
    return toNotation
  }

  // Other pieces show piece letter + destination
  const pieceSymbol = piece.type.charAt(0).toUpperCase()
  return `${pieceSymbol}${toNotation}`
}
