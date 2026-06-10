# Pacman Game Implementation Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Game Architecture](#game-architecture)
3. [Core Components](#core-components)
4. [Game Loop](#game-loop)
5. [Collision Detection](#collision-detection)
6. [AI System](#ai-system)
7. [Scoring System](#scoring-system)
8. [Level Progression](#level-progression)

## Introduction

Pacman is a classic maze-chase game where the player controls Pacman to eat pellets while avoiding ghosts. This guide covers the implementation details and architecture of a Pacman game.

## Game Architecture

### High-Level Structure

```
Game Engine
├── Game State Manager
├── Renderer
├── Input Handler
├── Physics Engine
├── AI System
└── Audio Manager
```

### Key Systems

- **Game State**: Tracks current game status (playing, paused, game over, level complete)
- **Entity Manager**: Manages Pacman, ghosts, pellets, and power-ups
- **Collision System**: Detects collisions between entities
- **Scoring System**: Calculates and tracks player score
- **Level System**: Manages maze layouts and difficulty progression

## Core Components

### Pacman Entity

**Properties:**
- Position (x, y)
- Direction (up, down, left, right)
- Speed (pixels per frame)
- State (normal, powered-up, dead)
- Lives remaining

**Methods:**
- `move()`: Update position based on direction
- `eat()`: Consume pellets and power-ups
- `takeDamage()`: Handle ghost collision
- `powerUp()`: Activate invincibility mode

### Ghost Entity

**Properties:**
- Position (x, y)
- Direction (up, down, left, right)
- Speed (varies by ghost and level)
- Type (Blinky, Pinky, Inky, Clyde)
- State (normal, frightened, dead)
- Home position

**Methods:**
- `move()`: Update position based on AI
- `chase()`: Chase Pacman
- `scatter()`: Return to home area
- `flee()`: Run away when frightened

### Pellet Entity

**Properties:**
- Position (x, y)
- Type (normal, power)
- Eaten (boolean)

**Methods:**
- `consume()`: Mark as eaten and award points

### Maze

**Properties:**
- Grid layout (walls, paths, tunnels)
- Dimensions (width, height)
- Pellet positions
- Ghost spawn points
- Pacman spawn point

**Methods:**
- `isWall()`: Check if position is blocked
- `getTile()`: Get tile type at position
- `getPath()`: Calculate valid movement paths

## Game Loop

### Frame Update Sequence

```
1. Handle Input
   └─ Update Pacman's intended direction

2. Update Entities
   ├─ Move Pacman
   ├─ Move Ghosts (AI)
   └─ Update power-up timers

3. Collision Detection
   ├─ Pacman-Pellet collisions
   ├─ Pacman-Ghost collisions
   └─ Pacman-Power-up collisions

4. Game State Updates
   ├─ Check level completion
   ├─ Check game over
   └─ Update score

5. Render
   ├─ Draw maze
   ├─ Draw entities
   ├─ Draw UI (score, lives)
   └─ Draw effects (animations)
```

### Timing

- **Frame Rate**: 60 FPS (16.67ms per frame)
- **Pacman Speed**: 1-2 tiles per second
- **Ghost Speed**: 0.75-1.5 tiles per second (varies by level)
- **Power-up Duration**: 8-10 seconds

## Collision Detection

### Bounding Box Collision

```javascript
function checkCollision(entity1, entity2) {
  return (
    entity1.x < entity2.x + entity2.width &&
    entity1.x + entity1.width > entity2.x &&
    entity1.y < entity2.y + entity2.height &&
    entity1.y + entity1.height > entity2.y
  );
}
```

### Tile-Based Collision

```javascript
function canMoveTo(x, y) {
  const tile = maze.getTile(x, y);
  return tile !== WALL && tile !== OBSTACLE;
}
```

### Collision Responses

- **Pacman + Pellet**: Award points, remove pellet
- **Pacman + Power-up**: Activate power mode, remove power-up
- **Pacman + Ghost (normal)**: Lose life, reset positions
- **Pacman + Ghost (powered)**: Award points, send ghost home

## AI System

### Ghost Behavior States

#### Scatter Mode
- Ghosts move toward their designated corner
- Duration: 7 seconds
- Allows player to escape

#### Chase Mode
- Ghosts pursue Pacman using pathfinding
- Duration: 20 seconds
- Difficulty increases with level

#### Frightened Mode
- Triggered by power-up consumption
- Ghosts move randomly
- Duration: 8-10 seconds
- Ghosts are vulnerable to Pacman

### Ghost Personalities

**Blinky (Red)**
- Direct pursuit of Pacman
- Scatter corner: Top-right
- Most aggressive

**Pinky (Pink)**
- Ambush strategy: targets 4 tiles ahead of Pacman
- Scatter corner: Top-left
- Predictable but dangerous

**Inky (Blue)**
- Complex algorithm using Blinky's position
- Scatter corner: Bottom-right
- Unpredictable behavior

**Clyde (Orange)**
- Chases when far, flees when close
- Scatter corner: Bottom-left
- Least aggressive

### Pathfinding Algorithm

```javascript
function findPath(start, target, maxDistance) {
  // BFS or A* algorithm
  // Returns next move toward target
  // Respects maze walls
}
```

## Scoring System

### Point Values

| Item | Points |
|------|--------|
| Pellet | 10 |
| Power Pellet | 50 |
| Ghost (1st) | 200 |
| Ghost (2nd) | 400 |
| Ghost (3rd) | 800 |
| Ghost (4th) | 1600 |
| Fruit Bonus | 100-5000 |

### Scoring Rules

- Points reset when power-up expires
- Consecutive ghost eating multiplies points
- Fruit appears at specific pellet counts
- Bonus points awarded for level completion

## Level Progression

### Difficulty Scaling

| Level | Ghost Speed | Pacman Speed | Power Duration | Scatter Time |
|-------|-------------|--------------|-----------------|--------------|
| 1 | 0.75 | 1.0 | 10s | 7s |
| 2-4 | 0.85 | 1.0 | 8s | 7s |
| 5+ | 1.0+ | 1.0 | 6s | 5s |

### Level Features

- Maze layout remains constant (original game)
- Ghost speeds increase progressively
- Power-up duration decreases
- Scatter/Chase timing adjusts
- Fruit bonuses increase

### Winning Conditions

- Clear all pellets from maze
- Avoid ghosts or eat them when powered
- Progress through all levels
- Maintain high score

---

*This guide provides the technical foundation for implementing a Pacman game.*
