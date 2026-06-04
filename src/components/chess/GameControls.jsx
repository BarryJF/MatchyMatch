/**
 * GameControls - Undo, Reset buttons
 */

import './GameControls.css';

export default function GameControls({
  onUndo,
  onReset,
  canUndo,
  gameOver,
}) {
  return (
    <div className="game-controls">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="btn-control"
        title="Undo last move"
      >
        ↶ Undo
      </button>
      <button
        onClick={onReset}
        className="btn-control btn-reset"
        title="Start new game"
      >
        🔄 New Game
      </button>
    </div>
  );
}
