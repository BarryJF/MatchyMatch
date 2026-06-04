# Pacman Game Implementation Guide

## Overview

This document provides technical details about implementing a Pacman game, including architecture, algorithms, and best practices.

## Project Structure

```
src/
├── components/
│   ├── Game.jsx
│   ├── Maze.jsx
│   ├── Pacman.jsx
│   └── Ghost.jsx
├── utils/
│   ├── gameLogic.js
│   ├── pathfinding.js
│   └── collision.js
└── styles/
    └── game.css
```

## Core Game Components

### 1. Game State Management

The game state should track:
- Pacman's position and direction
- Ghost positions and states
- Pellet locations and consumption status
- Power-up status and duration
- Score and lives
- Level information

```javascript
const gameState = {
  pacman: { x: 13, y: 15, direction: 'right' },
  ghosts: [
    { name: 'Blinky', x: 13, y: 11, color: 'red' },
    { name: 'Pinky', x: 12, y: 14, color: 'pink' },
    { name: 'Inky', x: 13, y: 14, color: 'blue' },
    { name: 'Clyde', x: 14, y: 14, color: 'orange' }
  ],
  pellets: [],
  powerPellets: [],
  score: 0,
  lives: 3,
  level: 1,
  isPoweredUp: false,
  powerUpTimer: 0
};
```

### 2. Maze Representation

Use a 2D array to represent the maze:
- `0` = walkable space
- `1` = wall
- `2` = pellet
- `3` = power pellet

```javascript
const maze = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
  [1,3,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,3,1],
  // ... more rows
];
```

### 3. Movement System

#### Pacman Movement
- Continuous movement in the last pressed direction
- Check for wall collisions before moving
- Handle tunnel wrapping at maze edges

```javascript
function movePacman(gameState, direction) {
  const { x, y } = gameState.pacman;
  let newX = x, newY = y;
  
  switch(direction) {
    case 'up': newY--; break;
    case 'down': newY++; break;
    case 'left': newX--; break;
    case 'right': newX++; break;
  }
  
  // Handle tunnel wrapping
  if (newX < 0) newX = maze[0].length - 1;
  if (newX >= maze[0].length) newX = 0;
  
  // Check collision with walls
  if (maze[newY][newX] !== 1) {
    gameState.pacman.x = newX;
    gameState.pacman.y = newY;
    gameState.pacman.direction = direction;
  }
}
```

#### Ghost Movement
- Use pathfinding algorithms (A*, BFS)
- Different behavior for each ghost
- Slower movement than Pacman

```javascript
function moveGhost(ghost, gameState) {
  // Blinky: Direct chase
  if (ghost.name === 'Blinky') {
    return chasePacman(ghost, gameState.pacman);
  }
  
  // Pinky: Ambush ahead
  if (ghost.name === 'Pinky') {
    const targetAhead = predictPacmanPosition(gameState.pacman, 4);
    return chasePacman(ghost, targetAhead);
  }
  
  // Inky: Complex algorithm
  if (ghost.name === 'Inky') {
    return complexAI(ghost, gameState);
  }
  
  // Clyde: Chase/Flee toggle
  if (ghost.name === 'Clyde') {
    return toggleChaseAndFlee(ghost, gameState);
  }
}
```

### 4. Collision Detection

```javascript
function checkCollisions(gameState) {
  const { pacman, ghosts } = gameState;
  
  // Check ghost collisions
  for (let ghost of ghosts) {
    if (pacman.x === ghost.x && pacman.y === ghost.y) {
      if (gameState.isPoweredUp) {
        // Eat ghost
        gameState.score += 200 * gameState.ghostsEaten;
        resetGhost(ghost);
      } else {
        // Lose life
        gameState.lives--;
        resetPacman();
      }
    }
  }
  
  // Check pellet consumption
  const cellValue = maze[pacman.y][pacman.x];
  if (cellValue === 2) {
    gameState.score += 10;
    maze[pacman.y][pacman.x] = 0;
  } else if (cellValue === 3) {
    gameState.score += 50;
    gameState.isPoweredUp = true;
    gameState.powerUpTimer = 300; // 10 seconds at 30 FPS
    maze[pacman.y][pacman.x] = 0;
  }
}
```

### 5. Game Loop

```javascript
function gameLoop(gameState) {
  // Update positions
  movePacman(gameState, gameState.nextDirection);
  
  for (let ghost of gameState.ghosts) {
    moveGhost(ghost, gameState);
  }
  
  // Check collisions
  checkCollisions(gameState);
  
  // Update power-up timer
  if (gameState.isPoweredUp) {
    gameState.powerUpTimer--;
    if (gameState.powerUpTimer <= 0) {
      gameState.isPoweredUp = false;
    }
  }
  
  // Check win condition
  if (allPelletsEaten(gameState)) {
    gameState.level++;
    resetLevel(gameState);
  }
  
  // Check lose condition
  if (gameState.lives <= 0) {
    gameState.gameOver = true;
  }
}
```

## Pathfinding Algorithms

### A* Algorithm for Ghost AI

```javascript
function aStar(start, goal, maze) {
  const openSet = [start];
  const cameFrom = new Map();
  const gScore = new Map();
  const fScore = new Map();
  
  const key = (pos) => `${pos.x},${pos.y}`;
  const heuristic = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  
  gScore.set(key(start), 0);
  fScore.set(key(start), heuristic(start, goal));
  
  while (openSet.length > 0) {
    // Find node with lowest fScore
    let current = openSet[0];
    let currentIndex = 0;
    
    for (let i = 1; i < openSet.length; i++) {
      if (fScore.get(key(openSet[i])) < fScore.get(key(current))) {
        current = openSet[i];
        currentIndex = i;
      }
    }
    
    if (current.x === goal.x && current.y === goal.y) {
      return reconstructPath(cameFrom, current);
    }
    
    openSet.splice(currentIndex, 1);
    
    // Check neighbors
    const neighbors = getWalkableNeighbors(current, maze);
    for (let neighbor of neighbors) {
      const tentativeGScore = gScore.get(key(current)) + 1;
      
      if (!gScore.has(key(neighbor)) || tentativeGScore < gScore.get(key(neighbor))) {
        cameFrom.set(key(neighbor), current);
        gScore.set(key(neighbor), tentativeGScore);
        fScore.set(key(neighbor), tentativeGScore + heuristic(neighbor, goal));
        
        if (!openSet.find(n => n.x === neighbor.x && n.y === neighbor.y)) {
          openSet.push(neighbor);
        }
      }
    }
  }
  
  return []; // No path found
}
```

## Performance Optimization

### 1. Spatial Partitioning
- Divide maze into regions
- Only check collisions in relevant regions
- Reduces collision detection overhead

### 2. Ghost AI Optimization
- Calculate paths every N frames instead of every frame
- Use simpler algorithms for distant ghosts
- Cache pathfinding results

### 3. Rendering Optimization
- Use canvas for rendering instead of DOM
- Batch updates
- Only redraw changed areas

## Testing Strategy

### Unit Tests
- Test movement logic
- Test collision detection
- Test pathfinding algorithms

### Integration Tests
- Test game state updates
- Test level progression
- Test game over conditions

### Performance Tests
- Measure frame rate
- Profile memory usage
- Optimize bottlenecks

## Best Practices

1. **Separation of Concerns**: Keep game logic separate from rendering
2. **State Management**: Use immutable state updates when possible
3. **Performance**: Profile before optimizing
4. **Code Organization**: Group related functionality
5. **Documentation**: Comment complex algorithms
6. **Testing**: Write tests for critical game logic

## References

- [A* Pathfinding Algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [Game Loop Architecture](https://gameprogrammingpatterns.com/game-loop.html)
- [Collision Detection](https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection)

---

*Last Updated: 2024*
