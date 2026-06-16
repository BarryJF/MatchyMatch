import { useState, useEffect, useRef } from 'react'
import {
  initializeGame,
  updateGame,
  GAME_STATES,
  DIRECTIONS,
  MAZE_WIDTH,
  MAZE_HEIGHT,
  TILE_SIZE,
  GHOST_COLORS,
} from './pacmanLogic'
import './PacmanBoard.css'

export default function PacmanBoard({ onNewGame }) {
  const [gameState, setGameState] = useState(() => initializeGame(1))
  const gameLoopRef = useRef(null)
  const inputBufferRef = useRef(DIRECTIONS.NONE)

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key.toLowerCase()) {
        case 'arrowup':
        case 'w':
          inputBufferRef.current = DIRECTIONS.UP
          e.preventDefault()
          break
        case 'arrowdown':
        case 's':
          inputBufferRef.current = DIRECTIONS.DOWN
          e.preventDefault()
          break
        case 'arrowleft':
        case 'a':
          inputBufferRef.current = DIRECTIONS.LEFT
          e.preventDefault()
          break
        case 'arrowright':
        case 'd':
          inputBufferRef.current = DIRECTIONS.RIGHT
          e.preventDefault()
          break
        case ' ':
          setGameState((prev) => ({
            ...prev,
            state:
              prev.state === GAME_STATES.PLAYING
                ? GAME_STATES.PAUSED
                : GAME_STATES.PLAYING,
          }))
          e.preventDefault()
          break
        case 'r':
          setGameState(initializeGame(1))
          e.preventDefault()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Game loop
  useEffect(() => {
    gameLoopRef.current = setInterval(() => {
      setGameState((prev) => {
        if (prev.state === GAME_STATES.STARTING) {
          return { ...prev, state: GAME_STATES.PLAYING }
        }

        if (prev.state !== GAME_STATES.PLAYING) {
          return prev
        }

        const newState = { ...prev }
        newState.pacman.nextDirection = inputBufferRef.current

        return updateGame(newState)
      })
    }, 1000 / 10) // 10 FPS for game logic

    return () => clearInterval(gameLoopRef.current)
  }, [])

  const handleRestart = () => {
    setGameState(initializeGame(1))
  }

  const handleNextLevel = () => {
    setGameState(initializeGame(gameState.level + 1))
  }

  return (
    <div className="pacman-container">
      <div className="pacman-header">
        <div className="pacman-score">
          <div className="score-label">Score</div>
          <div className="score-value">{gameState.score}</div>
        </div>
        <div className="pacman-level">
          <div className="level-label">Level</div>
          <div className="level-value">{gameState.level}</div>
        </div>
        <div className="pacman-lives">
          <div className="lives-label">Lives</div>
          <div className="lives-value">{'❤️'.repeat(gameState.lives)}</div>
        </div>
      </div>

      <div className="pacman-game-area">
        <svg
          width={MAZE_WIDTH * TILE_SIZE}
          height={MAZE_HEIGHT * TILE_SIZE}
          className="pacman-canvas"
        >
          {/* Draw maze */}
          {gameState.maze.map((row, y) =>
            row.map((cell, x) =>
              cell === 1 ? (
                <rect
                  key={`wall-${x}-${y}`}
                  x={x * TILE_SIZE}
                  y={y * TILE_SIZE}
                  width={TILE_SIZE}
                  height={TILE_SIZE}
                  fill="#1a1a2e"
                  stroke="#0f3460"
                  strokeWidth="0.5"
                />
              ) : null
            )
          )}

          {/* Draw pellets */}
          {gameState.pellets.map((row, y) =>
            row.map((hasPellet, x) =>
              hasPellet ? (
                <circle
                  key={`pellet-${x}-${y}`}
                  cx={x * TILE_SIZE + TILE_SIZE / 2}
                  cy={y * TILE_SIZE + TILE_SIZE / 2}
                  r="1.5"
                  fill="#ffb8db"
                />
              ) : null
            )
          )}

          {/* Draw power pellets */}
          {gameState.powerPellets.map((row, y) =>
            row.map((hasPowerPellet, x) =>
              hasPowerPellet ? (
                <circle
                  key={`power-pellet-${x}-${y}`}
                  cx={x * TILE_SIZE + TILE_SIZE / 2}
                  cy={y * TILE_SIZE + TILE_SIZE / 2}
                  r="4"
                  fill="#ffb8db"
                  opacity={gameState.powerUpTimer > 0 ? 0.7 : 1}
                />
              ) : null
            )
          )}

          {/* Draw Pacman */}
          <circle
            cx={gameState.pacman.x * TILE_SIZE + TILE_SIZE / 2}
            cy={gameState.pacman.y * TILE_SIZE + TILE_SIZE / 2}
            r={TILE_SIZE / 2 - 1}
            fill="#ffff00"
          />

          {/* Draw ghosts */}
          {gameState.ghosts.map((ghost) => (
            <g key={`ghost-${ghost.id}`}>
              {/* Ghost body */}
              <rect
                x={ghost.x * TILE_SIZE + 1}
                y={ghost.y * TILE_SIZE + 1}
                width={TILE_SIZE - 2}
                height={TILE_SIZE - 2}
                rx="2"
                fill={
                  ghost.vulnerable
                    ? '#4169e1'
                    : GHOST_COLORS[ghost.id] || '#ff0000'
                }
              />
              {/* Ghost eyes */}
              <circle
                cx={ghost.x * TILE_SIZE + 6}
                cy={ghost.y * TILE_SIZE + 6}
                r="1.5"
                fill="white"
              />
              <circle
                cx={ghost.x * TILE_SIZE + 14}
                cy={ghost.y * TILE_SIZE + 6}
                r="1.5"
                fill="white"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="pacman-controls">
        <div className="controls-info">
          <p>
            <strong>Controls:</strong> Arrow Keys or WASD to move
          </p>
          <p>Space to pause • R to restart</p>
        </div>

        {gameState.state === GAME_STATES.PAUSED && (
          <div className="pacman-overlay">
            <div className="overlay-content">
              <h3>PAUSED</h3>
              <p>Press Space to resume</p>
            </div>
          </div>
        )}

        {gameState.state === GAME_STATES.GAME_OVER && (
          <div className="pacman-overlay">
            <div className="overlay-content">
              <h3>GAME OVER</h3>
              <p>Final Score: {gameState.score}</p>
              <button onClick={handleRestart} className="pacman-button">
                Play Again
              </button>
            </div>
          </div>
        )}

        {gameState.state === GAME_STATES.LEVEL_COMPLETE && (
          <div className="pacman-overlay">
            <div className="overlay-content">
              <h3>LEVEL COMPLETE!</h3>
              <p>Score: {gameState.score}</p>
              <button onClick={handleNextLevel} className="pacman-button">
                Next Level
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
