/**
 * GameStatus - Display current game status
 */

import { COLORS } from '../../data/chessData';
import './GameStatus.css';

export default function GameStatus({ turn, gameStatus, isKingInCheck }) {
  const getStatusMessage = () => {
    if (gameStatus === 'checkmate') {
      const winner = turn === COLORS.WHITE ? 'Black' : 'White';
      return `${winner} wins! Checkmate`;
    }
    if (gameStatus === 'stalemate') {
      return 'Draw - Stalemate';
    }
    if (gameStatus === 'check') {
      return `${turn === COLORS.WHITE ? 'White' : 'Black'} is in check!`;
    }
    return `${turn === COLORS.WHITE ? 'White' : 'Black'} to move`;
  };

  const getStatusEmoji = () => {
    if (gameStatus === 'checkmate') return '🏆';
    if (gameStatus === 'stalemate') return '🤝';
    if (gameStatus === 'check') return '⚠️';
    return turn === COLORS.WHITE ? '⚪' : '⚫';
  };

  return (
    <div className="game-status">
      <div className="status-header">
        <span className="status-emoji">{getStatusEmoji()}</span>
        <span className="status-text">{getStatusMessage()}</span>
      </div>
      {gameStatus === 'active' && (
        <div className="turn-indicator">
          <div className={`turn-dot ${turn}`} />
          <span>{turn === COLORS.WHITE ? 'White' : 'Black'}</span>
        </div>
      )}
    </div>
  );
}
