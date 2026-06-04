/**
 * MoveHistory - Display move history in algebraic notation
 */

import './MoveHistory.css';

export default function MoveHistory({ moves }) {
  return (
    <div className="move-history">
      <div className="history-header">Move History</div>
      <div className="history-list">
        {moves.length === 0 ? (
          <div className="no-moves">No moves yet</div>
        ) : (
          moves.map((move, idx) => (
            <div key={idx} className="move-item">
              <span className="move-number">{idx + 1}.</span>
              <span className="move-notation">{move.notation}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
