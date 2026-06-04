/**
 * Board - 8x8 chess board grid
 */

import { PIECE_SYMBOLS, COLORS } from '../../data/chessData';
import './Board.css';

export default function Board({
  board,
  selectedSquare,
  validMoves,
  lastMove,
  onSquareClick,
  isKingInCheck,
}) {
  const isValidMove = (row, col) =>
    validMoves.some((m) => m.row === row && m.col === col);

  const isSelected = (row, col) =>
    selectedSquare && selectedSquare.row === row && selectedSquare.col === col;

  const isLastMoveSquare = (row, col) =>
    lastMove &&
    ((lastMove.from.row === row && lastMove.from.col === col) ||
      (lastMove.to.row === row && lastMove.to.col === col));

  const getKingPosition = (color) => {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col];
        if (piece && piece.type === 'king' && piece.color === color) {
          return { row, col };
        }
      }
    }
    return null;
  };

  const whiteKingPos = getKingPosition(COLORS.WHITE);
  const blackKingPos = getKingPosition(COLORS.BLACK);

  return (
    <div className="board">
      {board.map((row, rowIndex) =>
        row.map((piece, colIndex) => {
          const isLight = (rowIndex + colIndex) % 2 === 0;
          const selected = isSelected(rowIndex, colIndex);
          const validMove = isValidMove(rowIndex, colIndex);
          const lastMoveSquare = isLastMoveSquare(rowIndex, colIndex);

          // Check if this is the king in check
          const isKingChecked =
            isKingInCheck &&
            ((piece &&
              piece.type === 'king' &&
              piece.color === COLORS.WHITE &&
              whiteKingPos &&
              whiteKingPos.row === rowIndex &&
              whiteKingPos.col === colIndex) ||
              (piece &&
                piece.type === 'king' &&
                piece.color === COLORS.BLACK &&
                blackKingPos &&
                blackKingPos.row === rowIndex &&
                blackKingPos.col === colIndex));

          return (
            <button
              key={`${rowIndex}-${colIndex}`}
              className={`square ${isLight ? 'light' : 'dark'} ${
                selected ? 'selected' : ''
              } ${validMove ? 'valid-move' : ''} ${
                lastMoveSquare ? 'last-move' : ''
              } ${isKingChecked ? 'king-check' : ''}`}
              onClick={() => onSquareClick(rowIndex, colIndex)}
              aria-label={`Square ${String.fromCharCode(97 + colIndex)}${8 - rowIndex}`}
            >
              {/* Piece */}
              {piece && (
                <span className="piece" title={`${piece.color} ${piece.type}`}>
                  {PIECE_SYMBOLS[piece.color][piece.type]}
                </span>
              )}

              {/* Valid move indicator */}
              {validMove && <div className="move-dot" />}
            </button>
          );
        })
      )}
    </div>
  );
}
