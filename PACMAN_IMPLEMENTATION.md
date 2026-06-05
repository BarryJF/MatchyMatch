# Pacman Game Implementation Guide

## Project Structure

This document outlines the implementation details for the Pacman game in the MatchyMatch project.

## Core Components

### Game Engine
- **Maze Generation**: Procedural maze creation with walls and pathways
- **Collision Detection**: Detects collisions between Pacman, ghosts, and walls
- **Game Loop**: Main update and render cycle
- **State Management**: Tracks game state (playing, paused, game over, level complete)

### Pacman Character
- **Position**: Current x, y coordinates in the maze
- **Direction**: Current movement direction (up, down, left, right)
- **Speed**: Movement speed per frame
- **Lives**: Number of remaining lives (default: 3)
- **Invincibility**: Power-up state and duration

### Ghost AI System
- **Blinky (Red Ghost)**: Direct chase algorithm
  - Targets Pacman's current position
  - Most aggressive ghost
  
- **Pinky (Pink Ghost)**: Ambush algorithm
  - Targets 4 tiles ahead of Pacman
  - Attempts to cut off escape routes
  
- **Inky (Blue Ghost)**: Complex algorithm
  - Uses Pacman's position and Blinky's position
  - Unpredictable behavior
  
- **Clyde (Orange Ghost)**: Scatter/Chase algorithm
  - Alternates between chasing and fleeing
  - Returns to home corner when far from Pacman

### Pellet System
- **Regular Pellets**: 10 points each
- **Power Pellets**: 50 points, grants invincibility
- **Pellet Grid**: 2D array tracking pellet locations
- **Consumption**: Removes pellets when Pacman eats them

### Scoring System
- **Pellet**: +10 points
- **Power Pellet**: +50 points
- **Ghost (powered up)**: +200, +400, +800, +1600 (cumulative)
- **Fruit Bonus**: +100 to +5000 points
- **Level Completion**: Bonus based on remaining time

## Game Flow

### Initialization
1. Create maze layout
2. Position Pacman at center
3. Position ghosts at home base
4. Place all pellets and power pellets
5. Initialize score and lives

### Main Game Loop
1. **Input Processing**: Read player controls
2. **Update Pacman**: Move based on input
3. **Update Ghosts**: Execute AI algorithms
4. **Collision Detection**: Check for collisions
5. **Pellet Consumption**: Remove eaten pellets
6. **Scoring**: Update score
7. **Render**: Draw game state
8. **Check Win/Lose**: Determine game status

### Level Progression
1. Check if all pellets eaten
2. If yes, increase difficulty
3. Reset maze with new layout
4. Increase ghost speed
5. Decrease power-up duration

## Technical Specifications

### Maze Dimensions
- **Width**: 28 tiles
- **Height**: 31 tiles
- **Tile Size**: 8x8 pixels (standard)

### Movement Speed
- **Pacman**: 1 tile per frame (adjustable)
- **Ghosts**: 0.75-1 tile per frame (varies by level)
- **Frame Rate**: 60 FPS

### Power-Up Duration
- **Level 1**: 10 seconds
- **Level 2-4**: 8 seconds
- **Level 5+**: 6 seconds

### Ghost Respawn
- **Location**: Home base (center of maze)
- **Delay**: 3-5 seconds after being eaten
- **Vulnerability**: Ghosts are vulnerable for 3 seconds after respawn

## Input Handling

### Keyboard Controls
- **Arrow Keys**: Move Pacman (up, down, left, right)
- **WASD**: Alternative movement controls
- **Space**: Pause/Resume
- **R**: Restart game
- **M**: Mute/Unmute sound

### Input Buffering
- Store next intended direction
- Execute move on next valid opportunity
- Prevents missed inputs during rapid key presses

## Rendering

### Sprite System
- **Pacman**: 4 directional sprites + mouth animation
- **Ghosts**: 4 directional sprites per ghost + vulnerable state
- **Pellets**: Single sprite for regular and power pellets
- **Maze**: Tilemap-based rendering

### Animation
- **Pacman Mouth**: Opens and closes during movement
- **Ghost Eyes**: Blink during movement
- **Power-Up Flash**: Ghosts flash when vulnerable
- **Pellet Twinkle**: Power pellets blink

## Audio

### Sound Effects
- **Pellet Eat**: Short beep sound
- **Power-Up Activation**: Ascending tone
- **Ghost Eaten**: Descending tone
- **Level Complete**: Victory fanfare
- **Game Over**: Sad trombone

### Background Music
- **Main Theme**: Looping background music
- **Power-Up Theme**: Different music during invincibility
- **Mute Option**: Toggle sound on/off

## Performance Optimization

### Rendering Optimization
- Only render visible tiles
- Use sprite batching
- Cache static maze graphics

### AI Optimization
- Use pathfinding cache
- Update ghost AI every 2-4 frames
- Limit collision checks to nearby objects

### Memory Management
- Reuse object pools for ghosts and pellets
- Minimize garbage collection
- Pre-allocate arrays for game data

## Testing Strategy

### Unit Tests
- Collision detection algorithms
- Scoring calculations
- Ghost AI pathfinding
- Pellet consumption logic

### Integration Tests
- Game state transitions
- Level progression
- Score accumulation
- Ghost respawning

### Manual Testing
- Gameplay feel and responsiveness
- Ghost behavior patterns
- Edge cases (corner collisions, tunnel usage)
- Performance on various devices

## Future Enhancements

1. **Difficulty Settings**: Easy, Normal, Hard modes
2. **Leaderboard**: Track high scores
3. **Achievements**: Unlock badges for milestones
4. **Multiplayer**: Two-player modes
5. **Custom Mazes**: User-created maze editor
6. **Mobile Support**: Touch controls for mobile devices
7. **Accessibility**: Colorblind modes, screen reader support

## References

- Original Pacman (1980) - Namco
- Pacman AI Ghost Behavior: https://gameinternals.com/post/pacman-ghost-ai
- Game Development Best Practices
- JavaScript Canvas API Documentation

---

*Last Updated: 2024*
