/**
 * Checkers Game Logic
 * Handles board state, move validation, and game rules
 */

export const PIECE_TYPE = {
  EMPTY: 0,
  RED: 1,
  RED_KING: 2,
  BLACK: 3,
  BLACK_KING: 4,
}

export const PLAYER = {
  RED: 'red',
  BLACK: 'black',
}

/**
 * Initialize a new checkers board
 * 8x8 board with pieces in starting positions
 */
export function initializeBoard() {
  const board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(PIECE_TYPE.EMPTY))

  // Place red pieces (top)
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 8; col++) {
      if ((row + col) % 2 === 1) {
        board[row][col] = PIECE_TYPE.RED
      }
    }
  }

  // Place black pieces (bottom)
  for (let row = 5; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if ((row + col) % 2 === 1) {
        board[row][col] = PIECE_TYPE.BLACK
      }
    }
  }

  return board
}

/**
 * Get all valid moves for a piece at given position
 */
export function getValidMoves(board, row, col, forcedCaptures = null) {
  const piece = board[row][col]
  if (piece === PIECE_TYPE.EMPTY) return []

  const moves = []
  const isRed = piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING
  const isKing = piece === PIECE_TYPE.RED_KING || piece === PIECE_TYPE.BLACK_KING

  // If there are forced captures available, only return capture moves
  if (forcedCaptures && forcedCaptures.length > 0) {
    const pieceMoves = forcedCaptures.filter((m) => m.from.row === row && m.from.col === col)
    return pieceMoves
  }

  // Regular moves
  const directions = isKing ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : isRed ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]]

  for (const [dRow, dCol] of directions) {
    const newRow = row + dRow
    const newCol = col + dCol

    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8 && board[newRow][newCol] === PIECE_TYPE.EMPTY) {
      moves.push({
        from: { row, col },
        to: { row: newRow, col: newCol },
        capture: null,
      })
    }
  }

  // Capture moves
  for (const [dRow, dCol] of directions) {
    const captureRow = row + dRow
    const captureCol = col + dCol
    const newRow = row + dRow * 2
    const newCol = col + dCol * 2

    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
      const capturedPiece = board[captureRow][captureCol]
      const isEmpty = board[newRow][newCol] === PIECE_TYPE.EMPTY

      // Check if we can capture
      if (isEmpty && capturedPiece !== PIECE_TYPE.EMPTY) {
        const capturedIsRed = capturedPiece === PIECE_TYPE.RED || capturedPiece === PIECE_TYPE.RED_KING
        if (isRed !== capturedIsRed) {
          moves.push({
            from: { row, col },
            to: { row: newRow, col: newCol },
            capture: { row: captureRow, col: captureCol },
          })
        }
      }
    }
  }

  return moves
}

/**
 * Get all forced captures (captures that must be made)
 */
export function getForcedCaptures(board, player) {
  const captures = []
  const isRed = player === PLAYER.RED

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      const isPlayerPiece = isRed ? piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING : piece === PIECE_TYPE.BLACK || piece === PIECE_TYPE.BLACK_KING

      if (isPlayerPiece) {
        const moves = getValidMoves(board, row, col)
        const captureMoves = moves.filter((m) => m.capture !== null)
        captures.push(...captureMoves)
      }
    }
  }

  return captures
}

/**
 * Check if a move is valid
 */
export function isValidMove(board, move, player, forcedCaptures = null) {
  const moves = getValidMoves(board, move.from.row, move.from.col, forcedCaptures)
  return moves.some((m) => m.to.row === move.to.row && m.to.col === move.to.col && m.capture === move.capture)
}

/**
 * Execute a move on the board
 */
export function executeMove(board, move) {
  const newBoard = board.map((row) => [...row])
  const piece = newBoard[move.from.row][move.from.col]

  // Move piece
  newBoard[move.to.row][move.to.col] = piece
  newBoard[move.from.row][move.from.col] = PIECE_TYPE.EMPTY

  // Remove captured piece
  if (move.capture) {
    newBoard[move.capture.row][move.capture.col] = PIECE_TYPE.EMPTY
  }

  // Promote to king
  if ((piece === PIECE_TYPE.RED && move.to.row === 7) || (piece === PIECE_TYPE.BLACK && move.to.row === 0)) {
    newBoard[move.to.row][move.to.col] = piece === PIECE_TYPE.RED ? PIECE_TYPE.RED_KING : PIECE_TYPE.BLACK_KING
  }

  return newBoard
}

/**
 * Check if a player has any legal moves
 */
export function hasLegalMoves(board, player) {
  const isRed = player === PLAYER.RED

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      const isPlayerPiece = isRed ? piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING : piece === PIECE_TYPE.BLACK || piece === PIECE_TYPE.BLACK_KING

      if (isPlayerPiece) {
        const moves = getValidMoves(board, row, col)
        if (moves.length > 0) {
          return true
        }
      }
    }
  }

  return false
}

/**
 * Count pieces for a player
 */
export function countPieces(board, player) {
  const isRed = player === PLAYER.RED
  let count = 0

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (isRed && (piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING)) {
        count++
      } else if (!isRed && (piece === PIECE_TYPE.BLACK || piece === PIECE_TYPE.BLACK_KING)) {
        count++
      }
    }
  }

  return count
}

/**
 * Get game status
 */
export function getGameStatus(board, currentPlayer) {
  const redPieces = countPieces(board, PLAYER.RED)
  const blackPieces = countPieces(board, PLAYER.BLACK)
  const redHasMoves = hasLegalMoves(board, PLAYER.RED)
  const blackHasMoves = hasLegalMoves(board, PLAYER.BLACK)

  if (redPieces === 0) {
    return { status: 'game-over', winner: PLAYER.BLACK }
  }
  if (blackPieces === 0) {
    return { status: 'game-over', winner: PLAYER.RED }
  }
  if (!redHasMoves) {
    return { status: 'game-over', winner: PLAYER.BLACK }
  }
  if (!blackHasMoves) {
    return { status: 'game-over', winner: PLAYER.RED }
  }

  return { status: 'active', winner: null }
}

/**
 * AI move selection (simple strategy)
 */
export function getAIMove(board, difficulty = 'medium') {
  const captures = getForcedCaptures(board, PLAYER.BLACK)

  if (captures.length > 0) {
    // Prefer captures
    if (difficulty === 'hard') {
      // Prefer captures that lead to king promotion or capture more pieces
      return captures.reduce((best, move) => {
        const score = (move.to.row === 0 ? 10 : 0) + (move.capture ? 5 : 0)
        const bestScore = (best.to.row === 0 ? 10 : 0) + (best.capture ? 5 : 0)
        return score > bestScore ? move : best
      })
    }
    return captures[Math.floor(Math.random() * captures.length)]
  }

  // Get all legal moves
  const allMoves = []
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece === PIECE_TYPE.BLACK || piece === PIECE_TYPE.BLACK_KING) {
        const moves = getValidMoves(board, row, col)
        allMoves.push(...moves)
      }
    }
  }

  if (allMoves.length === 0) {
    return null
  }

  if (difficulty === 'hard') {
    // Prefer moves that advance pieces or promote to king
    return allMoves.reduce((best, move) => {
      const score = (move.to.row === 0 ? 10 : 0) + (move.to.row > move.from.row ? 2 : 0)
      const bestScore = (best.to.row === 0 ? 10 : 0) + (best.to.row > best.from.row ? 2 : 0)
      return score > bestScore ? move : best
    })
  }

  return allMoves[Math.floor(Math.random() * allMoves.length)]
}
