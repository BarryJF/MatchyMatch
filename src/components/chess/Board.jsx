import React from 'react'
import './ChessBoard.css'

/**
 * Chess square component
 */
function ChessSquare({ row, col, piece, isSelected, isValidMove, isLastMove, isCheck, onClick }) {
  const isLight = (row + col) % 2 === 0
  const squareClass = `chess-square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isValidMove ? 'valid-move' : ''} ${isLastMove ? 'last-move' : ''} ${isCheck ? 'check' : ''}`

  const pieceSymbols = {
    pawn: '♟',
    rook: '♜',
    knight: '♞',
    bishop: '♝',
    queen: '♛',
    king: '♚',
  }

  const getPieceSymbol = (p) => {
    if (!p) return ''
    const symbol = pieceSymbols[p.type]
    return p.color === 'white' ? symbol.toUpperCase() : symbol
  }

  return (
    <button
      className={squareClass}
      onClick={onClick}
      aria-label={`Square ${String.fromCharCode(97 + col)}${8 - row}`}
    >
      {piece && <span className={`piece ${piece.color}`}>{getPieceSymbol(piece)}</span>}
      {isValidMove && <span className="valid-move-indicator" />}
    </button>
  )
}

/**
 * Chess board component
 */
export function Board({ board, selectedSquare, validMoves, lastMove, gameStatus, turn, onSquareClick }) {
  const isCheck = gameStatus === 'check'

  return (
    <div className="chess-board">
      {board.map((row, rowIndex) =>
        row.map((piece, colIndex) => {
          const isSelected = selectedSquare && selectedSquare.row === rowIndex && selectedSquare.col === colIndex
          const isValidMove = validMoves.some((m) => m.row === rowIndex && m.col === colIndex)
          const isLastMove =
            lastMove &&
            ((lastMove.from.row === rowIndex && lastMove.from.col === colIndex) ||
              (lastMove.to.row === rowIndex && lastMove.to.col === colIndex))

          // Highlight king in check
          const isKingInCheck = isCheck && piece && piece.type === 'king' && piece.color === turn

          return (
            <ChessSquare
              key={`${rowIndex}-${colIndex}`}
              row={rowIndex}
              col={colIndex}
              piece={piece}
              isSelected={isSelected}
              isValidMove={isValidMove}
              isLastMove={isLastMove}
              isCheck={isKingInCheck}
              onClick={() => onSquareClick(rowIndex, colIndex)}
            />
          )
        })
      )}
    </div>
  )
}

export default Board
