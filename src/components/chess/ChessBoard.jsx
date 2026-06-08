import React from 'react'
import { useChessGame } from '../../hooks/useChessGame'
import { Board } from './Board'
import { GameStatus } from './GameStatus'
import { GameControls } from './GameControls'
import { CapturedPieces } from './CapturedPieces'
import { MoveHistory } from './MoveHistory'
import './ChessGame.css'

/**
 * Main Chess Game container component
 * Integrates all chess sub-components and manages game state
 */
export function ChessBoard({ onGoHome }) {
  const {
    board,
    turn,
    selectedSquare,
    validMoves,
    moveHistory,
    capturedPieces,
    gameStatus,
    selectSquare,
    undoMove,
    resetGame,
  } = useChessGame()

  const isCheckmate = gameStatus === 'checkmate'
  const isStalemate = gameStatus === 'stalemate'
  const gameOver = isCheckmate || isStalemate

  const lastMove = moveHistory.length > 0 ? moveHistory[moveHistory.length - 1] : null

  return (
    <div className="chess-game">
      {/* Header */}
      <div className="chess-header">
        <h1 className="chess-title">♟ Chess</h1>
        <p className="chess-subtitle">Classic 2-player chess</p>
      </div>

      {/* Game Status */}
      <GameStatus
        gameStatus={gameStatus}
        turn={turn}
        isCheckmate={isCheckmate}
        isStalemate={isStalemate}
      />

      {/* Main layout: board + side panel */}
      <div className="chess-layout">
        {/* Board */}
        <div className="chess-board-wrapper">
          {/* Board coordinates - top (black side) */}
          <div className="board-coordinates files">
            {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file) => (
              <span key={file} className="coord-label">
                {file}
              </span>
            ))}
          </div>

          <div className="board-with-ranks">
            {/* Rank labels */}
            <div className="board-coordinates ranks">
              {[8, 7, 6, 5, 4, 3, 2, 1].map((rank) => (
                <span key={rank} className="coord-label">
                  {rank}
                </span>
              ))}
            </div>

            {/* The actual board */}
            <Board
              board={board}
              selectedSquare={selectedSquare}
              validMoves={validMoves}
              lastMove={lastMove}
              gameStatus={gameStatus}
              turn={turn}
              onSquareClick={selectSquare}
            />
          </div>
        </div>

        {/* Side panel */}
        <div className="chess-side-panel">
          <CapturedPieces capturedPieces={capturedPieces} />
          <MoveHistory moveHistory={moveHistory} />
        </div>
      </div>

      {/* Controls */}
      <GameControls
        onUndo={undoMove}
        onReset={resetGame}
        onGoHome={onGoHome}
        canUndo={moveHistory.length > 0 && !gameOver}
      />

      {/* Game over overlay */}
      {gameOver && (
        <div className="game-over-overlay">
          <div className="game-over-card">
            <div className="game-over-emoji">{isCheckmate ? '♔' : '🤝'}</div>
            <h2 className="game-over-title">
              {isCheckmate
                ? `${turn === 'white' ? 'Black' : 'White'} Wins!`
                : "It's a Draw!"}
            </h2>
            <p className="game-over-message">
              {isCheckmate
                ? `Checkmate! ${turn === 'white' ? 'Black' : 'White'} has won the game.`
                : 'Stalemate! No legal moves available.'}
            </p>
            <p className="game-over-moves">
              Game lasted {moveHistory.length} move{moveHistory.length !== 1 ? 's' : ''}
            </p>
            <div className="game-over-actions">
              <button className="btn-play-again" onClick={resetGame}>
                🔄 Play Again
              </button>
              <button className="btn-go-home" onClick={onGoHome}>
                🏠 Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChessBoard
