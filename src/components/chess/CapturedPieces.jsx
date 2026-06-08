import React from 'react'
import './CapturedPieces.css'

export function CapturedPieces({ capturedPieces }) {
  const pieceSymbols = {
    pawn: '♟',
    rook: '♜',
    knight: '♞',
    bishop: '♝',
    queen: '♛',
    king: '♚',
  }

  const getPieceSymbol = (piece) => {
    const symbol = pieceSymbols[piece.type]
    return piece.color === 'white' ? symbol.toUpperCase() : symbol
  }

  const renderPieces = (pieces, color) => {
    const pieceCounts = {}
    pieces.forEach((piece) => {
      pieceCounts[piece.type] = (pieceCounts[piece.type] || 0) + 1
    })

    return (
      <div className={`captured-group ${color}`}>
        <div className="captured-label">{color === 'white' ? 'White' : 'Black'} Captured:</div>
        <div className="captured-pieces">
          {Object.entries(pieceCounts).map(([type, count]) => (
            <span key={type} className="captured-piece" title={`${count} ${type}(s)`}>
              {getPieceSymbol({ type, color })}
              {count > 1 && <span className="piece-count">×{count}</span>}
            </span>
          ))}
          {pieces.length === 0 && <span className="no-captures">—</span>}
        </div>
      </div>
    )
  }

  return (
    <div className="captured-pieces-container">
      {renderPieces(capturedPieces.white, 'white')}
      {renderPieces(capturedPieces.black, 'black')}
    </div>
  )
}

export default CapturedPieces
