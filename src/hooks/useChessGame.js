import { useReducer, useCallback } from 'react'
import {
  createInitialBoard,
  getValidMoves,
  executeMove,
  getGameStatus,
  COLORS,
  moveToNotation,
} from '../utils/chessRules'

const initialState = {
  board: createInitialBoard(),
  turn: COLORS.WHITE,
  selectedSquare: null,
  validMoves: [],
  moveHistory: [],
  capturedPieces: { white: [], black: [] },
  gameStatus: 'active',
}

function chessReducer(state, action) {
  switch (action.type) {
    case 'SELECT_SQUARE': {
      const { row, col } = action.payload
      const { board, turn, selectedSquare, validMoves } = state

      // Deselect if clicking same square
      if (selectedSquare && selectedSquare.row === row && selectedSquare.col === col) {
        return { ...state, selectedSquare: null, validMoves: [] }
      }

      // Execute move if clicking a valid destination
      if (selectedSquare && validMoves.some((m) => m.row === row && m.col === col)) {
        const result = executeMove(board, selectedSquare.row, selectedSquare.col, row, col)
        if (!result) return state

        const { board: newBoard, captured, promotion } = result

        // Update captured pieces
        let newCaptured = state.capturedPieces
        if (captured) {
          newCaptured = { ...state.capturedPieces }
          const capturedColor = captured.color === COLORS.WHITE ? 'white' : 'black'
          newCaptured[capturedColor] = [...newCaptured[capturedColor], captured]
        }

        // Build move record
        const notation = moveToNotation(board, selectedSquare.row, selectedSquare.col, row, col)
        const moveRecord = {
          notation,
          from: { row: selectedSquare.row, col: selectedSquare.col },
          to: { row, col },
          piece: board[selectedSquare.row][selectedSquare.col].type,
          captured,
          promotion,
          turn,
        }

        const nextTurn = turn === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE
        const newStatus = getGameStatus(newBoard, nextTurn)

        return {
          ...state,
          board: newBoard,
          turn: nextTurn,
          selectedSquare: null,
          validMoves: [],
          moveHistory: [...state.moveHistory, moveRecord],
          capturedPieces: newCaptured,
          gameStatus: newStatus,
        }
      }

      // Select a new piece
      const piece = board[row][col]
      if (piece && piece.color === turn) {
        const moves = getValidMoves(board, row, col, turn)
        return { ...state, selectedSquare: { row, col }, validMoves: moves }
      }

      // Clicked empty square or opponent piece with nothing selected
      return { ...state, selectedSquare: null, validMoves: [] }
    }

    case 'UNDO_MOVE': {
      if (state.moveHistory.length === 0) return state

      const newHistory = state.moveHistory.slice(0, -1)

      // Replay all moves from scratch
      let newBoard = createInitialBoard()
      let newCaptured = { white: [], black: [] }
      let currentTurn = COLORS.WHITE

      for (const move of newHistory) {
        const result = executeMove(newBoard, move.from.row, move.from.col, move.to.row, move.to.col)
        if (result) {
          newBoard = result.board
          if (result.captured) {
            const capturedColor = result.captured.color === COLORS.WHITE ? 'white' : 'black'
            newCaptured[capturedColor] = [...newCaptured[capturedColor], result.captured]
          }
        }
        currentTurn = currentTurn === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE
      }

      const newStatus = getGameStatus(newBoard, currentTurn)

      return {
        ...state,
        board: newBoard,
        turn: currentTurn,
        selectedSquare: null,
        validMoves: [],
        moveHistory: newHistory,
        capturedPieces: newCaptured,
        gameStatus: newStatus,
      }
    }

    case 'RESET_GAME': {
      return { ...initialState, board: createInitialBoard() }
    }

    default:
      return state
  }
}

/**
 * Custom hook for managing chess game state and logic
 */
export function useChessGame() {
  const [state, dispatch] = useReducer(chessReducer, initialState)

  const selectSquare = useCallback((row, col) => {
    dispatch({ type: 'SELECT_SQUARE', payload: { row, col } })
  }, [])

  const undoMove = useCallback(() => {
    dispatch({ type: 'UNDO_MOVE' })
  }, [])

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET_GAME' })
  }, [])

  return {
    board: state.board,
    turn: state.turn,
    selectedSquare: state.selectedSquare,
    validMoves: state.validMoves,
    moveHistory: state.moveHistory,
    capturedPieces: state.capturedPieces,
    gameStatus: state.gameStatus,
    selectSquare,
    undoMove,
    resetGame,
  }
}
