/**
 * ChessBoard - Main chess game component
 */

import { useState } from 'react';
import { useChessGame } from '../../hooks/useChessGame';
import { PIECE_SYMBOLS, COLORS } from '../../data/chessData';
import Board from './Board';
import GameStatus from './GameStatus';
import GameControls from './GameControls';
import CapturedPieces from './CapturedPieces';
import MoveHistory from './MoveHistory';
import Toast from '../Toast';
import './ChessBoard.css';

export default function ChessBoard() {
  const {
    board,
    turn,
    selectedSquare,
    validMoves,
    moveHistory,
    gameStatus,
    capturedPieces,
    lastMove,
    handleSquareClick,
    undoMove,
    resetGame,
    isKingInCheck,
  } = useChessGame();

  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };

  const handleUndo = () => {
    if (moveHistory.length === 0) {
      showToast('No moves to undo');
      return;
    }
    undoMove();
    showToast('Move undone');
  };

  const handleReset = () => {
    if (window.confirm('Start a new game?')) {
      resetGame();
      showToast('New game started');
    }
  };

  return (
    <div className="chess-board-container">
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}

      <div className="chess-main">
        {/* Board */}
        <div className="chess-board-wrapper">
          <Board
            board={board}
            selectedSquare={selectedSquare}
            validMoves={validMoves}
            lastMove={lastMove}
            onSquareClick={handleSquareClick}
            isKingInCheck={isKingInCheck}
          />
        </div>

        {/* Right sidebar */}
        <div className="chess-sidebar">
          {/* Game Status */}
          <GameStatus
            turn={turn}
            gameStatus={gameStatus}
            isKingInCheck={isKingInCheck()}
          />

          {/* Captured Pieces */}
          <CapturedPieces capturedPieces={capturedPieces} />

          {/* Game Controls */}
          <GameControls
            onUndo={handleUndo}
            onReset={handleReset}
            canUndo={moveHistory.length > 0}
            gameOver={gameStatus === 'checkmate' || gameStatus === 'stalemate'}
          />

          {/* Move History */}
          <MoveHistory moves={moveHistory} />
        </div>
      </div>
    </div>
  );
}
