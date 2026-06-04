/**
 * useChessGame - Main chess game state and logic hook
 */

import { useState, useCallback, useEffect } from 'react';
import {
  createInitialBoard,
  copyBoard,
  COLORS,
  positionToNotation,
} from '../data/chessData';
import {
  getValidMoves,
  isKingInCheck,
  getGameStatus,
} from '../utils/chessRules';

export function useChessGame() {
  const [board, setBoard] = useState(() => createInitialBoard());
  const [turn, setTurn] = useState(COLORS.WHITE);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [gameStatus, setGameStatus] = useState('active');
  const [capturedPieces, setCapturedPieces] = useState({
    [COLORS.WHITE]: [],
    [COLORS.BLACK]: [],
  });
  const [lastMove, setLastMove] = useState(null);

  // Update game status whenever board or turn changes
  useEffect(() => {
    const status = getGameStatus(board, turn);
    setGameStatus(status);
  }, [board, turn]);

  /**
   * Handle square click
   */
  const handleSquareClick = useCallback(
    (row, col) => {
      // Game is over
      if (gameStatus === 'checkmate' || gameStatus === 'stalemate') {
        return;
      }

      // If clicking same square, deselect
      if (selectedSquare && selectedSquare.row === row && selectedSquare.col === col) {
        setSelectedSquare(null);
        setValidMoves([]);
        return;
      }

      // If clicking a valid move destination
      if (
        selectedSquare &&
        validMoves.some((m) => m.row === row && m.col === col)
      ) {
        makeMove(selectedSquare.row, selectedSquare.col, row, col);
        return;
      }

      // Select new piece
      const piece = board[row][col];
      if (piece && piece.color === turn) {
        setSelectedSquare({ row, col });
        const moves = getValidMoves(board, row, col, turn);
        setValidMoves(moves);
      } else {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    },
    [board, turn, selectedSquare, validMoves, gameStatus]
  );

  /**
   * Make a move
   */
  const makeMove = useCallback(
    (fromRow, fromCol, toRow, toCol) => {
      const newBoard = copyBoard(board);
      const piece = newBoard[fromRow][fromCol];
      const captured = newBoard[toRow][toCol];

      // Move piece
      newBoard[toRow][toCol] = piece;
      newBoard[fromRow][fromCol] = null;

      // Mark piece as moved (for castling/pawn rules)
      if (piece) {
        piece.moved = true;
      }

      // Handle pawn promotion
      if (
        piece.type === 'pawn' &&
        ((piece.color === COLORS.WHITE && toRow === 0) ||
          (piece.color === COLORS.BLACK && toRow === 7))
      ) {
        piece.type = 'queen'; // Default to queen
      }

      // Track captured piece
      if (captured) {
        setCapturedPieces((prev) => ({
          ...prev,
          [turn]: [...prev[turn], captured],
        }));
      }

      // Record move
      const notation = `${positionToNotation(fromRow, fromCol)}${positionToNotation(
        toRow,
        toCol
      )}`;
      setMoveHistory((prev) => [...prev, { from: { row: fromRow, col: fromCol }, to: { row: toRow, col: toCol }, notation }]);
      setLastMove({ from: { row: fromRow, col: fromCol }, to: { row: toRow, col: toCol } });

      // Update board and switch turn
      setBoard(newBoard);
      setTurn(turn === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE);
      setSelectedSquare(null);
      setValidMoves([]);
    },
    [board, turn]
  );

  /**
   * Undo last move
   */
  const undoMove = useCallback(() => {
    if (moveHistory.length === 0) return;

    const newHistory = [...moveHistory];
    const lastMoveRecord = newHistory.pop();
    setMoveHistory(newHistory);

    // Reconstruct board from history
    const newBoard = createInitialBoard();
    let currentTurn = COLORS.WHITE;
    const newCaptured = {
      [COLORS.WHITE]: [],
      [COLORS.BLACK]: [],
    };

    for (const move of newHistory) {
      const piece = newBoard[move.from.row][move.from.col];
      const captured = newBoard[move.to.row][move.to.col];

      newBoard[move.to.row][move.to.col] = piece;
      newBoard[move.from.row][move.from.col] = null;

      if (piece) {
        piece.moved = true;
      }

      if (captured) {
        newCaptured[currentTurn].push(captured);
      }

      currentTurn = currentTurn === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
    }

    setBoard(newBoard);
    setTurn(currentTurn);
    setCapturedPieces(newCaptured);
    setSelectedSquare(null);
    setValidMoves([]);
    setLastMove(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
  }, [moveHistory]);

  /**
   * Reset game
   */
  const resetGame = useCallback(() => {
    setBoard(createInitialBoard());
    setTurn(COLORS.WHITE);
    setSelectedSquare(null);
    setValidMoves([]);
    setMoveHistory([]);
    setCapturedPieces({
      [COLORS.WHITE]: [],
      [COLORS.BLACK]: [],
    });
    setLastMove(null);
    setGameStatus('active');
  }, []);

  return {
    board,
    turn,
    selectedSquare,
    validMoves,
    moveHistory,
    gameStatus,
    capturedPieces,
    lastMove,
    handleSquareClick,
    makeMove,
    undoMove,
    resetGame,
    isKingInCheck: () => isKingInCheck(board, turn),
  };
}
