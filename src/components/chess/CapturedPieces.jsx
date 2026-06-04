/**
 * CapturedPieces - Display captured pieces for each side
 */

import { PIECE_SYMBOLS, COLORS } from '../../data/chessData';
import './CapturedPieces.css';

export default function CapturedPieces({ capturedPieces }) {
  const renderCapturedPieces = (pieces) => {
    if (pieces.length === 0) {
      return <span className="no-captures">—</span>;
    }

    // Sort by piece type for consistent display
    const sorted = [...pieces].sort((a, b) => {
      const order = { pawn: 0, knight: 1, bishop: 2, rook: 3, queen: 4 };
      return order[a.type] - order[b.type];
    });

    return sorted.map((piece, idx) => (
      <span key={idx} className="captured-piece" title={piece.type}>
        {PIECE_SYMBOLS[piece.color][piece.type]}
      </span>
    ));
  };

  return (
    <div className="captured-pieces">
      <div className="captured-section">
        <div className="captured-label">Black Captured</div>
        <div className="captured-list">
          {renderCapturedPieces(capturedPieces[COLORS.WHITE])}
        </div>
      </div>

      <div className="captured-section">
        <div className="captured-label">White Captured</div>
        <div className="captured-list">
          {renderCapturedPieces(capturedPieces[COLORS.BLACK])}
        </div>
      </div>
    </div>
  );
}
