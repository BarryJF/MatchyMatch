# Pacman Game Implementation Guide

## Project Overview

This document provides technical details about the Pacman game implementation in the MatchyMatch project.

## Architecture

### Core Components

#### Game Engine
- Handles game state management
- Manages game loop and frame updates
- Coordinates between game entities

#### Pacman Entity
- Player-controlled character
- Handles movement and collision detection
- Manages power-up state and invincibility timer

#### Ghost Entities
- AI-controlled enemies
- Individual behavior patterns for each ghost
- Pathfinding and chase algorithms

#### Maze System
- Defines walkable and blocked areas
- Manages pellet and power-pellet placement
- Handles tunnel mechanics

#### Collision Detection
- Detects Pacman-pellet collisions
- Detects Pacman-ghost collisions
- Detects Pacman-wall collisions

### Game States

```
START -> PLAYING -> POWER_UP -> PLAYING -> LEVEL_COMPLETE -> START
                 \-> GHOST_COLLISION -> GAME_OVER
```

## Key Features

### Movement System
- Smooth directional movement
- Queue-based input handling
- Wall collision prevention

### Scoring System
- Pellet collection: +10 points
- Power pellet collection: +50 points
- Ghost consumption: +200/400/800/1600 points
- Level completion bonus

### AI System
- Blinky: Direct chase algorithm
- Pinky: Predictive interception
- Inky: Complex scatter/chase behavior
- Clyde: Proximity-based switching

### Power-Up Mechanics
- 8-10 second invincibility duration
- Ghost vulnerability state
- Respawn mechanics for consumed ghosts

## File Structure

```
src/
├── games/
│   └── pacman/
│       ├── PacmanGame.js
│       ├── entities/
│       │   ├── Pacman.js
│       │   ├── Ghost.js
│       │   └── Maze.js
│       ├── systems/
│       │   ├── CollisionSystem.js
│       │   ├── AISystem.js
│       │   └── ScoringSystem.js
│       └── constants/
│           └── pacmanConstants.js
```

## Development Guidelines

### Adding New Features
1. Identify the appropriate system or entity
2. Implement feature logic
3. Add unit tests
4. Update this documentation

### Performance Considerations
- Use spatial partitioning for collision detection
- Cache maze pathfinding results
- Optimize ghost AI calculations
- Minimize DOM updates

### Testing
- Unit tests for entity behavior
- Integration tests for game systems
- Performance benchmarks for AI

## Future Enhancements

- [ ] Difficulty scaling algorithm
- [ ] Leaderboard system
- [ ] Multiple maze layouts
- [ ] Power-up variations
- [ ] Sound effects and music
- [ ] Mobile touch controls
- [ ] Multiplayer support

## Debugging Tips

### Common Issues
- **Ghosts stuck in walls**: Check collision detection logic
- **Pacman moving too fast**: Verify frame rate calculations
- **Pellets not disappearing**: Check collision detection for pellets
- **Score not updating**: Verify scoring system integration

### Debug Mode
Enable debug mode to visualize:
- Collision boxes
- Ghost pathfinding
- Maze structure
- Entity positions

## Performance Metrics

- Target FPS: 60
- Ghost AI update frequency: 10 times per second
- Collision detection: Every frame
- Rendering: Every frame

## References

- Original Pacman arcade game (1980)
- Pacman 30th Anniversary Edition
- Academic papers on game AI
- Classic arcade game design patterns

---

*Last Updated: 2024*
