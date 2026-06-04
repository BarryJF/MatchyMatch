# Pacman Game Guide

## Overview

Pacman is a classic arcade game where the player controls a character (Pacman) that navigates through a maze, eating pellets while avoiding ghosts. The objective is to clear the maze of all pellets while staying alive.

## Game Mechanics

### Objective
- **Primary Goal**: Eat all the pellets in the maze
- **Secondary Goal**: Avoid being caught by ghosts
- **Bonus**: Eat power pellets to temporarily turn the tables on ghosts

### Controls
- **Arrow Keys** or **WASD**: Move Pacman in the desired direction
- **Space**: Pause/Resume game
- **R**: Restart game

### Scoring System
- **Pellet**: 10 points
- **Power Pellet**: 50 points
- **Ghost (when powered up)**: 200, 400, 800, 1600 points (cumulative)
- **Fruit Bonus**: 100-5000 points (varies by level)

## Game Elements

### Pacman
- The player-controlled character
- Moves through the maze eating pellets
- Can move in four directions: up, down, left, right
- Loses a life when caught by a ghost
- Gains temporary invincibility when eating a power pellet

### Pellets
- Small dots scattered throughout the maze
- Worth 10 points each
- Must be eaten to complete the level
- Typically 240 pellets per maze

### Power Pellets
- Larger dots located in the corners of the maze
- Worth 50 points each
- Grant temporary invincibility (8-10 seconds)
- Allow Pacman to eat ghosts for bonus points
- Typically 4 power pellets per maze

### Ghosts
- AI-controlled enemies that chase Pacman
- Each ghost has unique behavior patterns:
  - **Blinky (Red)**: Directly chases Pacman
  - **Pinky (Pink)**: Tries to ambush Pacman ahead
  - **Inky (Blue)**: Unpredictable, uses complex algorithm
  - **Clyde (Orange)**: Alternates between chasing and fleeing

### Maze
- The game board where all action takes place
- Contains walls that block movement
- Includes tunnels on the sides for quick traversal
- Resets after each level with increased difficulty

## Game States

### Starting State
- Pacman positioned in the center of the maze
- All pellets and power pellets in place
- Ghosts in their starting positions
- Score: 0
- Lives: 3

### Active Gameplay
- Pacman moves continuously in the last pressed direction
- Ghosts patrol and chase according to their AI
- Pellets disappear when eaten
- Score increases with each pellet consumed

### Power-Up State
- Pacman becomes invincible
- Ghosts turn blue and flee
- Eating ghosts awards bonus points
- Effect lasts 8-10 seconds
- Ghosts respawn at their home base

### Level Complete
- All pellets eaten
- Score displayed
- Difficulty increases
- Next level begins

### Game Over
- All lives lost
- Final score displayed
- Option to restart or quit

## Difficulty Levels

### Level 1
- Ghost speed: Moderate
- Pacman speed: Standard
- Ghost AI: Basic

### Level 2+
- Ghost speed: Increases progressively
- Pacman speed: Remains constant
- Ghost AI: More sophisticated
- Power-up duration: Decreases

## Strategy Tips

1. **Plan Your Route**: Think ahead about which pellets to eat and in what order
2. **Use Tunnels**: Escape through side tunnels to evade ghosts
3. **Corner Strategy**: Use corners to your advantage when being chased
4. **Power Pellet Timing**: Save power pellets for when you're surrounded
5. **Ghost Patterns**: Learn each ghost's behavior to predict their movements
6. **Safe Zones**: Identify areas where ghosts move slowly or predictably

## Winning Conditions

- **Level Complete**: Eat all pellets and survive
- **Game Won**: Complete all levels (typically 256 levels in original)
- **High Score**: Achieve the highest possible score

## Losing Conditions

- **Ghost Collision**: Touching a ghost without power-up loses a life
- **Game Over**: Losing all 3 lives ends the game
- **Time Limit**: Some versions include time limits per level

## Historical Context

Pacman was released in 1980 by Namco and became one of the most iconic video games of all time. The game's simple yet addictive gameplay, combined with its colorful characters and memorable music, made it a cultural phenomenon.

### Key Milestones
- **1980**: Original arcade release
- **1981**: Widespread popularity in arcades worldwide
- **1982**: Ms. Pac-Man released as a sequel
- **1983+**: Numerous ports and variations across gaming platforms
- **Present**: Still played and referenced in modern gaming culture

## Variations

### Ms. Pac-Man
- Female protagonist
- Different maze layouts
- Faster gameplay
- More challenging ghost AI

### Super Pac-Man
- Larger maze
- Power-ups with different effects
- Boss battles
- Multiple lives and continues

### Pac-Man Championship Edition
- Modern graphics and sound
- Time-based gameplay
- Leaderboards
- Multiple game modes

## Fun Facts

- The original game was called "Puck Man" in Japan
- The name was changed to "Pac-Man" for international release to avoid vandalism
- The game was designed by Toru Iwatani
- Pacman's iconic "waka waka" sound is one of the most recognizable video game sounds
- The game has been ported to nearly every gaming platform ever created
- A perfect game (eating all pellets without losing a life) is extremely rare

## Conclusion

Pacman remains a timeless classic that continues to entertain players of all ages. Its simple yet challenging gameplay, combined with its iconic characters and memorable design, ensures its place in video game history. Whether you're a casual player or a competitive speedrunner, Pacman offers endless hours of entertainment.

---

*Last Updated: 2024*
