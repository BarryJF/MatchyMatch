import React, { useState } from 'react'
import './GameControls.css'

export function GameControls({ onUndo, onReset, onGoHome, canUndo }) {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleReset = () => {
    if (showConfirm) {
      onReset()
      setShowConfirm(false)
    } else {
      setShowConfirm(true)
    }
  }

  const handleCancelReset = () => {
    setShowConfirm(false)
  }

  return (
    <div className="game-controls">
      {showConfirm ? (
        <div className="confirm-reset">
          <span className="confirm-text">Reset game?</span>
          <button className="btn btn-danger" onClick={handleReset}>
            Yes, Reset
          </button>
          <button className="btn btn-secondary" onClick={handleCancelReset}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <button
            className="btn btn-secondary"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo last move"
          >
            ↩ Undo
          </button>
          <button className="btn btn-warning" onClick={handleReset} title="Start a new game">
            🔄 New Game
          </button>
          <button className="btn btn-ghost" onClick={onGoHome} title="Return to game picker">
            🏠 Home
          </button>
        </>
      )}
    </div>
  )
}

export default GameControls
