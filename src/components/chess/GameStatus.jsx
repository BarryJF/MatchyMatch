import React from 'react'
import './GameStatus.css'

export function GameStatus({ gameStatus, turn, isCheckmate, isStalemate }) {
  const getStatusMessage = () => {
    if (isCheckmate) {
      const winner = turn === 'white' ? 'Black' : 'White'
      return `${winner} wins! ♔ Checkmate`
    }
    if (isStalemate) {
      return 'Draw - Stalemate'
    }
    if (gameStatus === 'check') {
      return `${turn === 'white' ? 'White' : 'Black'} is in Check! ⚠️`
    }
    return `${turn === 'white' ? 'White' : 'Black'} to move`
  }

  const getStatusClass = () => {
    if (isCheckmate) return 'status-checkmate'
    if (isStalemate) return 'status-stalemate'
    if (gameStatus === 'check') return 'status-check'
    return 'status-active'
  }

  return (
    <div className={`game-status ${getStatusClass()}`}>
      <span className="status-text">{getStatusMessage()}</span>
    </div>
  )
}

export default GameStatus
