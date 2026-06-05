import { useState, useEffect, useCallback, useRef } from 'react'
import {
  initializeBoard,
  getValidMoves,
  getForcedCaptures,
  executeMove,
  getGameStatus,
  getAIMove,
  countPieces,
  PIECE_TYPE,
  PLAYER,
} from './checkersLogic'
import './checkers.css'

export default function CheckersBoard({ onNewGame }) {
  const [board, setBoard] = useState(() => initializeBoard())
  const [currentPlayer, setCurrentPlayer] = useState(PLAYER.RED)
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [validMoves, setValidMoves] = useState([])
  const [gameStatus, setGameStatus] = useState('active')
  const [winner, setWinner] = useState(null)
  const [redScore, setRedScore] = useState(0)
  const [blackScore, setBlackScore] = useState(0)
  const [difficulty, setDifficulty] = useState('medium')
  const [gameStarted, setGameStarted] = useState(false)
  const [isAIThinking, setIsAIThinking] = useState(false)
  const gameStatusRef = useRef({ status: 'active', winner: null })

  // Update game status ref whenever board changes
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const status = getGameStatus(board)
    gameStatusRef.current = status
    if (status.status === 'game-over') {
      setGameStatus('game-over')
      setWinner(status.winner)
    }
  }, [board])

  // AI move
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (currentPlayer === PLAYER.BLACK && gameStatusRef.current.status === 'active' && gameStarted) {
      setIsAIThinking(true)
      const timer = setTimeout(() => {
        const move = getAIMove(board, difficulty)
        if (move) {
          const newBoard = executeMove(board, move)
          setBoard(newBoard)

          // Check for additional captures
          const additionalCaptures = getValidMoves(newBoard, move.to.row, move.to.col).filter((m) => m.capture !== null)
          if (move.capture && additionalCaptures.length > 0) {
            // Continue with same piece
            setSelectedPiece({ row: move.to.row, col: move.to.col })
            setValidMoves(additionalCaptures)
          } else {
            // Switch to red player
            setCurrentPlayer(PLAYER.RED)
            setSelectedPiece(null)
            setValidMoves([])
          }

          if (move.capture) {
            setBlackScore((s) => s + 1)
          }
        }
        setIsAIThinking(false)
      }, 500)

      return () => clearTimeout(timer)
    }
  }, [currentPlayer, gameStarted, board, difficulty])

  const handleSquareClick = useCallback((row, col) => {
    if (gameStatusRef.current.status === 'game-over' || isAIThinking) return

    setBoard((prevBoard) => {
      const piece = prevBoard[row][col]
      const isPlayerPiece = piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING

      // If clicking on own piece, select it
      if (isPlayerPiece && currentPlayer === PLAYER.RED) {
        setSelectedPiece({ row, col })
        const forced = getForcedCaptures(prevBoard, PLAYER.RED)
        const moves = getValidMoves(prevBoard, row, col, forced.length > 0 ? forced : null)
        setValidMoves(moves)
        return prevBoard
      }

      // If a piece is selected and clicking on valid move
      if (selectedPiece) {
        const move = validMoves.find((m) => m.to.row === row && m.to.col === col)
        if (move) {
          const newBoard = executeMove(prevBoard, move)

          // Check for additional captures
          const additionalCaptures = getValidMoves(newBoard, move.to.row, move.to.col).filter((m) => m.capture !== null)
          if (move.capture && additionalCaptures.length > 0) {
            // Continue with same piece
            setSelectedPiece({ row: move.to.row, col: move.to.col })
            setValidMoves(additionalCaptures)
          } else {
            // Switch to black player
            setCurrentPlayer(PLAYER.BLACK)
            setSelectedPiece(null)
            setValidMoves([])
          }

          if (move.capture) {
            setRedScore((s) => s + 1)
          }

          if (!gameStarted) {
            setGameStarted(true)
          }

          return newBoard
        } else {
          // Deselect
          setSelectedPiece(null)
          setValidMoves([])
          return prevBoard
        }
      }

      return prevBoard
    })
  }, [currentPlayer, selectedPiece, validMoves, gameStarted, isAIThinking])

  const handleNewGame = () => {
    setBoard(initializeBoard())
    setCurrentPlayer(PLAYER.RED)
    setSelectedPiece(null)
    setValidMoves([])
    setGameStatus('active')
    setWinner(null)
    setRedScore(0)
    setBlackScore(0)
    setGameStarted(false)
    gameStatusRef.current = { status: 'active', winner: null }
    onNewGame()
  }

  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty)
    handleNewGame()
  }

  const redPieces = countPieces(board, PLAYER.RED)
  const blackPieces = countPieces(board, PLAYER.BLACK)

  return (
    <div className="checkers-container">
      {/* Header */}
      <div className="checkers-header">
        <h1>Checkers</h1>
        <div className="difficulty-selector">
          <label>Difficulty:</label>
          <select value={difficulty} onChange={(e) => handleDifficultyChange(e.target.value)} disabled={gameStarted}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Score and Status */}
      <div className="checkers-status">
        <div className="player-info red">
          <span className="player-name">You (Red)</span>
          <span className="player-pieces">{redPieces} pieces</span>
          <span className="player-score">Captured: {redScore}</span>
        </div>
        <div className="game-status">
          {gameStatus === 'active' ? (
            <div>
              <p className={`current-player ${currentPlayer}`}>{currentPlayer === PLAYER.RED ? 'Your Turn' : "AI's Turn"}</p>
              {isAIThinking && <p className="ai-thinking">AI is thinking...</p>}
            </div>
          ) : (
            <div>
              <p className="game-over">Game Over!</p>
              <p className={`winner ${winner}`}>{winner === PLAYER.RED ? 'You Won! 🎉' : 'AI Won!'}</p>
            </div>
          )}
        </div>
        <div className="player-info black">
          <span className="player-name">AI (Black)</span>
          <span className="player-pieces">{blackPieces} pieces</span>
          <span className="player-score">Captured: {blackScore}</span>
        </div>
      </div>

      {/* Board */}
      <div className="checkers-board">
        {board.map((row, rowIdx) =>
          row.map((piece, colIdx) => {
            const isLight = (rowIdx + colIdx) % 2 === 0
            const isSelected = selectedPiece && selectedPiece.row === rowIdx && selectedPiece.col === colIdx
            const isValidMove = validMoves.some((m) => m.to.row === rowIdx && m.to.col === colIdx)

            return (
              <div
                key={`${rowIdx}-${colIdx}`}
                className={`checkers-square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isValidMove ? 'valid-move' : ''}`}
                onClick={() => handleSquareClick(rowIdx, colIdx)}
              >
                {piece !== PIECE_TYPE.EMPTY && (
                  <div className={`checkers-piece ${piece === PIECE_TYPE.RED || piece === PIECE_TYPE.RED_KING ? 'red' : 'black'} ${piece === PIECE_TYPE.RED_KING || piece === PIECE_TYPE.BLACK_KING ? 'king' : ''}`}>
                    {(piece === PIECE_TYPE.RED_KING || piece === PIECE_TYPE.BLACK_KING) && <span className="king-symbol">♔</span>}
                  </div>
                )}
                {isValidMove && <div className="move-indicator"></div>}
              </div>
            )
          })
        )}
      </div>

      {/* Controls */}
      <div className="checkers-controls">
        <button onClick={handleNewGame} className="btn btn-primary">
          New Game
        </button>
      </div>
    </div>
  )
}
