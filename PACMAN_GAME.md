# Pacman Game

A classic Pacman game implementation built with React and Vite.

## Overview

This is a faithful recreation of the iconic Pacman arcade game, featuring the classic gameplay mechanics where Pacman navigates through a maze, collecting pellets while avoiding ghosts.

## Game Features

### Core Gameplay
- **Maze Navigation**: Navigate Pacman through a dynamic maze layout
- **Pellet Collection**: Collect all pellets scattered throughout the maze to complete levels
- **Power-ups**: Collect power pellets to temporarily turn the tables on ghosts
- **Ghost AI**: Intelligent ghost behavior with different personalities and movement patterns
- **Score System**: Track your score as you collect pellets and defeat ghosts
- **Lives System**: Start with multiple lives; lose a life when caught by a ghost

### Game Mechanics
- **Pellets**: Small dots worth 10 points each
- **Power Pellets**: Large dots that make ghosts vulnerable for a limited time (worth 50 points)
- **Ghost Consumption**: Eat vulnerable ghosts for bonus points (200, 400, 800, 1600 points)
- **Level Progression**: Complete a level by collecting all pellets
- **Increasing Difficulty**: Each level increases ghost speed and reduces power-up duration

## Controls

### Keyboard Controls
- **Arrow Keys** or **WASD**: Move Pacman in the desired direction
  - `↑` / `W`: Move Up
  - `↓` / `S`: Move Down
  - `←` / `A`: Move Left
  - `→` / `D`: Move Right

### Game Controls
- **Space**: Pause/Resume game
- **R**: Restart game
- **P**: Toggle pause

## Game Rules

1. **Objective**: Collect all pellets in the maze without being caught by ghosts
2. **Movement**: Pacman moves continuously in the last direction pressed
3. **Walls**: Pacman cannot pass through walls; ghosts can move through certain passages
4. **Ghost Behavior**:
   - **Blinky (Red)**: Aggressive, chases Pacman directly
   - **Pinky (Pink)**: Ambushes, targets ahead of Pacman
   - **Inky (Cyan)**: Unpredictable, uses complex targeting
   - **Clyde (Orange)**: Scatters when far, chases when close
5. **Power-ups**: When Pacman eats a power pellet, ghosts become vulnerable for 6 seconds
6. **Caught**: If a ghost touches Pacman, Pacman loses a life
7. **Game Over**: Game ends when all lives are lost
8. **Victory**: Complete all levels to win

## Scoring

| Action | Points |
|--------|--------|
| Pellet | 10 |
| Power Pellet | 50 |
| Ghost (1st) | 200 |
| Ghost (2nd) | 400 |
| Ghost (3rd) | 800 |
| Ghost (4th) | 1600 |
| Level Completion Bonus | 500 |

## Game States

### Playing
- Pacman is actively moving through the maze
- Ghosts are chasing or scattering
- Score and lives are displayed

### Paused
- All movement stops
- Game state is preserved
- Can resume from pause

### Power Mode
- Ghosts turn blue and become vulnerable
- Pacman can eat ghosts for bonus points
- Duration: 6 seconds (decreases with each level)

### Level Complete
- All pellets collected
- Bonus points awarded
- Next level begins with increased difficulty

### Game Over
- All lives lost
- Final score displayed
- Option to restart

## Technical Implementation

### Architecture
- **React Components**: Modular component structure for game board, Pacman, ghosts, and UI
- **Game Loop**: Continuous update cycle for movement and collision detection
- **State Management**: React hooks for game state, score, lives, and level
- **Collision Detection**: Pixel-perfect collision detection for walls and ghosts

### Technologies
- **React**: UI framework and component management
- **Vite**: Fast build tool and development server
- **Canvas/SVG**: Rendering game graphics
- **JavaScript**: Game logic and AI algorithms

### Key Components
- `Game`: Main game container and state management
- `GameBoard`: Maze layout and rendering
- `Pacman`: Player character with movement logic
- `Ghost`: Ghost entities with AI behavior
- `UI`: Score, lives, and game status display

## Difficulty Levels

### Level 1
- Ghost Speed: Normal
- Power-up Duration: 6 seconds
- Pellet Count: 240

### Level 2+
- Ghost Speed: +10% per level
- Power-up Duration: -0.5 seconds per level (minimum 2 seconds)
- Pellet Count: 240

## Tips & Strategies

1. **Plan Your Route**: Think ahead to avoid getting trapped by ghosts
2. **Use Corners**: Corners are safe spots where ghosts have difficulty cornering you
3. **Power-up Timing**: Use power-ups strategically to clear ghosts and earn bonus points
4. **Tunnel Escape**: Use the tunnel passages to escape pursuing ghosts
5. **Ghost Patterns**: Learn ghost movement patterns to predict their behavior
6. **Safe Zones**: Identify safe areas in the maze to take breaks

## Game Settings

### Adjustable Parameters
- **Maze Size**: 19x21 grid (classic arcade size)
- **Ghost Count**: 4 ghosts with unique behaviors
- **Initial Lives**: 3 lives
- **Starting Speed**: 1 tile per game tick
- **Power-up Duration**: 6 seconds (level 1)

## Future Enhancements

- [ ] Multiple maze layouts
- [ ] Difficulty settings (Easy, Normal, Hard)
- [ ] Sound effects and background music
- [ ] Leaderboard system
- [ ] Mobile touch controls
- [ ] Multiplayer mode
- [ ] Custom maze editor
- [ ] Achievements and badges

## How to Play

1. **Start Game**: Click the "Start Game" button or press Space
2. **Move Pacman**: Use arrow keys or WASD to navigate
3. **Collect Pellets**: Move over pellets to collect them
4. **Avoid Ghosts**: Don't let ghosts touch you
5. **Eat Power-ups**: Collect power pellets to turn the tables
6. **Complete Level**: Collect all pellets to advance
7. **Reach High Score**: Try to beat your previous high score

## Game Over Conditions

- **Caught by Ghost**: Lose a life when touched by a ghost
- **All Lives Lost**: Game ends when you run out of lives
- **Victory**: Complete all levels to win the game

## Credits

Inspired by the classic Pacman arcade game by Namco (1980).

---

**Enjoy the game and try to beat your high score!** 🎮👾
