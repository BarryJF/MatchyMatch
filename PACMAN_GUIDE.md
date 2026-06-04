# Pacman Game - Complete Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Game Mechanics](#game-mechanics)
4. [Characters](#characters)
5. [Gameplay Tips](#gameplay-tips)
6. [Advanced Strategies](#advanced-strategies)
7. [Scoring](#scoring)
8. [Troubleshooting](#troubleshooting)

## Introduction

Pacman is a legendary arcade game that has captivated players for over four decades. In this game, you control Pacman, a yellow character navigating through a maze, eating pellets while avoiding colorful ghosts. The objective is simple yet challenging: clear the maze of all pellets without being caught.

## Getting Started

### Installation
1. Clone the repository
2. Install dependencies with `npm install`
3. Run the game with `npm run dev`
4. Open your browser and navigate to the local server

### First Steps
- Use arrow keys or WASD to move Pacman
- Press Space to pause/resume
- Press R to restart the game
- Eat all pellets to complete a level

## Game Mechanics

### Core Gameplay Loop
1. **Movement**: Pacman moves continuously in the last pressed direction
2. **Pellet Collection**: Eating pellets increases your score
3. **Ghost Avoidance**: Avoid touching ghosts (unless powered up)
4. **Level Completion**: Eat all pellets to advance to the next level
5. **Difficulty Increase**: Each level gets progressively harder

### Lives System
- Start with 3 lives
- Lose a life when caught by a ghost
- Game ends when all lives are lost
- No extra lives in standard mode

### Power-Up Mechanics
- **Power Pellets**: Large pellets in maze corners
- **Effect**: Temporarily makes ghosts vulnerable
- **Duration**: 8-10 seconds per power pellet
- **Bonus**: Eating ghosts during power-up grants increasing points (200, 400, 800, 1600)

## Characters

### Pacman (You)
- **Color**: Yellow
- **Speed**: Constant throughout the game
- **Ability**: Eats pellets and power pellets
- **Vulnerability**: Can be caught by ghosts (unless powered up)

### Ghosts

#### Blinky (Red Ghost)
- **Behavior**: Direct pursuit of Pacman
- **Strategy**: Always chases your current position
- **Difficulty**: Moderate - predictable but relentless

#### Pinky (Pink Ghost)
- **Behavior**: Ambush tactics
- **Strategy**: Tries to intercept Pacman ahead of movement
- **Difficulty**: High - requires evasion planning

#### Inky (Blue Ghost)
- **Behavior**: Unpredictable and complex
- **Strategy**: Uses sophisticated algorithms to hunt
- **Difficulty**: Very High - hardest to predict

#### Clyde (Orange Ghost)
- **Behavior**: Alternating chase and retreat
- **Strategy**: Switches between aggressive and passive modes
- **Difficulty**: Medium - somewhat predictable patterns

## Gameplay Tips

### Basic Tips
1. **Plan Ahead**: Think about your route before moving
2. **Use Tunnels**: Side tunnels provide escape routes
3. **Corner Advantage**: Use corners to create distance from ghosts
4. **Pellet Priority**: Focus on clearing pellets systematically
5. **Ghost Patterns**: Learn each ghost's movement patterns

### Intermediate Tips
1. **Power Pellet Timing**: Use power pellets strategically when surrounded
2. **Safe Zones**: Identify areas where ghosts move slowly
3. **Bait and Switch**: Lead ghosts away from uncollected pellets
4. **Tunnel Escapes**: Master quick tunnel traversals
5. **Ghost Respawn**: Know where ghosts respawn after being eaten

### Defensive Strategies
1. **Never Trap Yourself**: Always maintain an escape route
2. **Avoid Corners**: Don't get cornered by multiple ghosts
3. **Predictive Movement**: Anticipate ghost positions
4. **Safe Paths**: Memorize safe routes through the maze
5. **Timing**: Wait for the right moment to move through dangerous areas

## Advanced Strategies

### Maze Navigation
- **Systematic Clearing**: Clear pellets in a logical pattern
- **Spiral Technique**: Work from outside to inside
- **Quadrant Method**: Divide maze into sections and clear each
- **Tunnel Mastery**: Use tunnels for quick repositioning

### Ghost Management
- **Blinky Evasion**: Move perpendicular to his approach
- **Pinky Prediction**: Move away from where you're heading
- **Inky Unpredictability**: Keep moving and avoid patterns
- **Clyde Exploitation**: Use his retreat phases to advance

### Scoring Optimization
- **Ghost Chains**: Eat multiple ghosts during one power-up for exponential points
- **Fruit Bonuses**: Collect bonus fruits when available
- **Pellet Efficiency**: Minimize backtracking to maximize pellets per second
- **Perfect Runs**: Attempt to complete levels without losing lives

## Scoring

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

### Level Progression
- **Level 1**: Base difficulty
- **Level 2-5**: Moderate increase
- **Level 6-10**: Significant difficulty spike
- **Level 11+**: Maximum difficulty with minimal power-up duration

## Troubleshooting

### Common Issues

**Q: Pacman moves too fast/slow**
- A: Check your keyboard settings and ensure no keys are stuck

**Q: Ghosts seem unfair**
- A: Each ghost has specific patterns - learn them to predict movements

**Q: Can't complete a level**
- A: Try the systematic clearing approach and use power pellets wisely

**Q: Game keeps crashing**
- A: Clear browser cache and restart the game

### Performance Tips
- Close other browser tabs for better performance
- Ensure your browser is up to date
- Disable browser extensions that might interfere
- Use a modern browser (Chrome, Firefox, Safari, Edge)

## Conclusion

Mastering Pacman requires practice, patience, and strategic thinking. Start with the basic tips, gradually incorporate intermediate strategies, and work your way up to advanced techniques. Remember, the key to success is understanding ghost behavior patterns and planning your maze navigation carefully.

Good luck, and enjoy the classic arcade experience!

---

*Last Updated: 2024*
*For more information, see PACMAN.md*
