// Pac-Man Game Logic

export const MAZE_WIDTH = 28
export const MAZE_HEIGHT = 31
export const TILE_SIZE = 20

// Game states
export const GAME_STATES = {
  PLAYING: 'playing',
  PAUSED: 'paused',
  GAME_OVER: 'gameOver',
  LEVEL_COMPLETE: 'levelComplete',
  STARTING: 'starting',
}

// Directions
export const DIRECTIONS = {
  UP: { x: 0, y: -1, name: 'up' },
  DOWN: { x: 0, y: 1, name: 'down' },
  LEFT: { x: -1, y: 0, name: 'left' },
  RIGHT: { x: 1, y: 0, name: 'right' },
  NONE: { x: 0, y: 0, name: 'none' },
}

// Ghost types
export const GHOST_TYPES = {
  BLINKY: 'blinky', // Red - direct chase
  PINKY: 'pinky', // Pink - ambush
  INKY: 'inky', // Blue - unpredictable
  CLYDE: 'clyde', // Orange - scatter/chase
}

// Ghost colors
export const GHOST_COLORS = {
  blinky: '#ff0000',
  pinky: '#ffb8ff',
  inky: '#00ffff',
  clyde: '#ffb847',
}

// Create initial maze (1 = wall, 0 = path)
export function createMaze() {
  const maze = Array(MAZE_HEIGHT)
    .fill(null)
    .map(() => Array(MAZE_WIDTH).fill(0))

  // Add walls (simplified maze structure)
  // Outer walls
  for (let y = 0; y < MAZE_HEIGHT; y++) {
    maze[y][0] = 1
    maze[y][MAZE_WIDTH - 1] = 1
  }
  for (let x = 0; x < MAZE_WIDTH; x++) {
    maze[0][x] = 1
    maze[MAZE_HEIGHT - 1][x] = 1
  }

  // Add some internal walls to create maze structure
  const addWallBlock = (startX, startY, width, height) => {
    for (let y = startY; y < startY + height; y++) {
      for (let x = startX; x < startX + width; x++) {
        if (x >= 0 && x < MAZE_WIDTH && y >= 0 && y < MAZE_HEIGHT) {
          maze[y][x] = 1
        }
      }
    }
  }

  // Create a simple maze pattern
  addWallBlock(2, 2, 3, 3)
  addWallBlock(8, 2, 3, 3)
  addWallBlock(14, 2, 3, 3)
  addWallBlock(20, 2, 3, 3)
  addWallBlock(24, 2, 3, 3)

  addWallBlock(2, 8, 3, 3)
  addWallBlock(8, 8, 3, 3)
  addWallBlock(14, 8, 3, 3)
  addWallBlock(20, 8, 3, 3)
  addWallBlock(24, 8, 3, 3)

  addWallBlock(2, 14, 3, 3)
  addWallBlock(8, 14, 3, 3)
  addWallBlock(14, 14, 3, 3)
  addWallBlock(20, 14, 3, 3)
  addWallBlock(24, 14, 3, 3)

  addWallBlock(2, 20, 3, 3)
  addWallBlock(8, 20, 3, 3)
  addWallBlock(14, 20, 3, 3)
  addWallBlock(20, 20, 3, 3)
  addWallBlock(24, 20, 3, 3)

  addWallBlock(2, 26, 3, 3)
  addWallBlock(8, 26, 3, 3)
  addWallBlock(14, 26, 3, 3)
  addWallBlock(20, 26, 3, 3)
  addWallBlock(24, 26, 3, 3)

  return maze
}

// Create pellets grid
export function createPellets(maze) {
  const pellets = Array(MAZE_HEIGHT)
    .fill(null)
    .map(() => Array(MAZE_WIDTH).fill(false))

  for (let y = 1; y < MAZE_HEIGHT - 1; y++) {
    for (let x = 1; x < MAZE_WIDTH - 1; x++) {
      if (maze[y][x] === 0) {
        pellets[y][x] = true
      }
    }
  }

  return pellets
}

// Create power pellets (4 corners)
export function createPowerPellets() {
  const powerPellets = Array(MAZE_HEIGHT)
    .fill(null)
    .map(() => Array(MAZE_WIDTH).fill(false))

  powerPellets[2][2] = true
  powerPellets[2][MAZE_WIDTH - 3] = true
  powerPellets[MAZE_HEIGHT - 3][2] = true
  powerPellets[MAZE_HEIGHT - 3][MAZE_WIDTH - 3] = true

  return powerPellets
}

// Check if position is valid (not a wall)
export function isValidPosition(x, y, maze) {
  if (x < 0 || x >= MAZE_WIDTH || y < 0 || y >= MAZE_HEIGHT) {
    return false
  }
  return maze[y][x] === 0
}

// Check collision with walls
export function canMove(x, y, maze) {
  return isValidPosition(x, y, maze)
}

// Calculate distance between two points
export function distance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
}

// Simple pathfinding for ghosts (Manhattan distance)
export function getGhostDirection(ghostX, ghostY, pacmanX, pacmanY, maze, ghostType) {
  const directions = [DIRECTIONS.UP, DIRECTIONS.DOWN, DIRECTIONS.LEFT, DIRECTIONS.RIGHT]
  let bestDirection = DIRECTIONS.UP
  let bestDistance = Infinity

  for (const dir of directions) {
    const newX = ghostX + dir.x
    const newY = ghostY + dir.y

    if (!canMove(newX, newY, maze)) continue

    let targetX = pacmanX
    let targetY = pacmanY

    // Different ghost behaviors
    if (ghostType === GHOST_TYPES.PINKY) {
      // Pinky tries to ambush 4 tiles ahead
      targetX = pacmanX + DIRECTIONS.RIGHT.x * 4
      targetY = pacmanY + DIRECTIONS.RIGHT.y * 4
    } else if (ghostType === GHOST_TYPES.CLYDE) {
      // Clyde alternates between chasing and fleeing
      const dist = distance(newX, newY, pacmanX, pacmanY)
      if (dist < 8) {
        // Flee
        targetX = 1
        targetY = 1
      }
    }

    const dist = distance(newX, newY, targetX, targetY)
    if (dist < bestDistance) {
      bestDistance = dist
      bestDirection = dir
    }
  }

  return bestDirection
}

// Initialize game state
export function initializeGame(level = 1) {
  const maze = createMaze()
  const pellets = createPellets(maze)
  const powerPellets = createPowerPellets()

  return {
    maze,
    pellets,
    powerPellets,
    pacman: {
      x: Math.floor(MAZE_WIDTH / 2),
      y: Math.floor(MAZE_HEIGHT / 2),
      direction: DIRECTIONS.NONE,
      nextDirection: DIRECTIONS.NONE,
    },
    ghosts: [
      {
        id: GHOST_TYPES.BLINKY,
        x: Math.floor(MAZE_WIDTH / 2) - 2,
        y: Math.floor(MAZE_HEIGHT / 2) - 2,
        direction: DIRECTIONS.LEFT,
        vulnerable: false,
        vulnerableTimer: 0,
      },
      {
        id: GHOST_TYPES.PINKY,
        x: Math.floor(MAZE_WIDTH / 2) + 2,
        y: Math.floor(MAZE_HEIGHT / 2) - 2,
        direction: DIRECTIONS.RIGHT,
        vulnerable: false,
        vulnerableTimer: 0,
      },
      {
        id: GHOST_TYPES.INKY,
        x: Math.floor(MAZE_WIDTH / 2) - 2,
        y: Math.floor(MAZE_HEIGHT / 2) + 2,
        direction: DIRECTIONS.LEFT,
        vulnerable: false,
        vulnerableTimer: 0,
      },
      {
        id: GHOST_TYPES.CLYDE,
        x: Math.floor(MAZE_WIDTH / 2) + 2,
        y: Math.floor(MAZE_HEIGHT / 2) + 2,
        direction: DIRECTIONS.RIGHT,
        vulnerable: false,
        vulnerableTimer: 0,
      },
    ],
    score: 0,
    lives: 3,
    level,
    state: GAME_STATES.STARTING,
    powerUpTimer: 0,
    pelletsRemaining: pellets.flat().filter(Boolean).length,
  }
}

// Update game state
export function updateGame(gameState) {
  const newState = JSON.parse(JSON.stringify(gameState))

  // Update power-up timer
  if (newState.powerUpTimer > 0) {
    newState.powerUpTimer--
  } else {
    // Disable vulnerability when timer expires
    newState.ghosts.forEach((ghost) => {
      ghost.vulnerable = false
    })
  }

  // Move Pacman
  const nextDir = newState.pacman.nextDirection
  let newX = newState.pacman.x + nextDir.x
  let newY = newState.pacman.y + nextDir.y

  // Handle tunnel wrapping
  if (newX < 0) newX = MAZE_WIDTH - 1
  if (newX >= MAZE_WIDTH) newX = 0

  if (canMove(newX, newY, newState.maze)) {
    newState.pacman.x = newX
    newState.pacman.y = newY
    newState.pacman.direction = nextDir
  } else {
    // Try to continue in current direction
    newX = newState.pacman.x + newState.pacman.direction.x
    newY = newState.pacman.y + newState.pacman.direction.y

    if (newX < 0) newX = MAZE_WIDTH - 1
    if (newX >= MAZE_WIDTH) newX = 0

    if (canMove(newX, newY, newState.maze)) {
      newState.pacman.x = newX
      newState.pacman.y = newY
    }
  }

  // Eat pellets
  if (newState.pellets[newState.pacman.y][newState.pacman.x]) {
    newState.pellets[newState.pacman.y][newState.pacman.x] = false
    newState.score += 10
    newState.pelletsRemaining--
  }

  // Eat power pellets
  if (newState.powerPellets[newState.pacman.y][newState.pacman.x]) {
    newState.powerPellets[newState.pacman.y][newState.pacman.x] = false
    newState.score += 50
    newState.powerUpTimer = 300 // 5 seconds at 60 FPS
    newState.ghosts.forEach((ghost) => {
      ghost.vulnerable = true
    })
  }

  // Move ghosts
  newState.ghosts.forEach((ghost) => {
    const direction = getGhostDirection(
      ghost.x,
      ghost.y,
      newState.pacman.x,
      newState.pacman.y,
      newState.maze,
      ghost.id
    )

    let ghostNewX = ghost.x + direction.x
    let ghostNewY = ghost.y + direction.y

    // Handle tunnel wrapping
    if (ghostNewX < 0) ghostNewX = MAZE_WIDTH - 1
    if (ghostNewX >= MAZE_WIDTH) ghostNewX = 0

    if (canMove(ghostNewX, ghostNewY, newState.maze)) {
      ghost.x = ghostNewX
      ghost.y = ghostNewY
      ghost.direction = direction
    }
  })

  // Check collisions with ghosts
  newState.ghosts.forEach((ghost) => {
    if (ghost.x === newState.pacman.x && ghost.y === newState.pacman.y) {
      if (ghost.vulnerable) {
        // Eat ghost
        newState.score += 200
        ghost.x = Math.floor(MAZE_WIDTH / 2)
        ghost.y = Math.floor(MAZE_HEIGHT / 2)
      } else {
        // Lose life
        newState.lives--
        if (newState.lives <= 0) {
          newState.state = GAME_STATES.GAME_OVER
        } else {
          // Reset positions
          newState.pacman.x = Math.floor(MAZE_WIDTH / 2)
          newState.pacman.y = Math.floor(MAZE_HEIGHT / 2)
          newState.pacman.direction = DIRECTIONS.NONE
          newState.pacman.nextDirection = DIRECTIONS.NONE
        }
      }
    }
  })

  // Check level complete
  if (newState.pelletsRemaining === 0) {
    newState.state = GAME_STATES.LEVEL_COMPLETE
  }

  return newState
}
