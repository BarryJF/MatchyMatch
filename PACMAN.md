# Pacman Game Documentation

## Overview

Pacman is a classic arcade-style game where the player controls Pacman, a character that navigates through a maze, eating pellets while avoiding ghosts. The goal is to eat all the pellets in the maze without being caught by the ghosts.

---

## Game Mechanics

### Objective
- **Primary Goal**: Eat all pellets scattered throughout the maze
- **Secondary Goal**: Achieve the highest score possible
- **Win Condition**: Clear all pellets from the maze
- **Lose Condition**: Get caught by a ghost (collision with any ghost)

### Pacman Movement
- **Controls**: Arrow keys, WASD, or swipe gestures on mobile
- **Speed**: Constant movement speed through the maze
- **Direction**: Can move in 4 directions (Up, Down, Left, Right)
- **Wrapping**: Pacman wraps around the maze edges (exits one side, enters the opposite)

### Pellets
- **Regular Pellets**: Small dots scattered throughout the maze
  - Worth **10 points** each
  - Must be eaten to win the game
- **Power Pellets**: Larger dots placed in the corners of the maze
  - Worth **50 points** each
  - Grant temporary invincibility (power-up mode)
  - Duration: 8-10 seconds

### Power-Up Mode
When Pacman eats a power pellet:
- Pacman becomes invincible and turns a different color (e.g., white/bright)
- Ghosts become vulnerable and turn blue
- Ghosts can be eaten for bonus points (200, 400, 800, 1600 points progressively)
- Power-up duration: 8-10 seconds
- After power-up expires, ghosts return to normal behavior

### Ghosts
- **Count**: 4 ghosts with distinct personalities and colors
  - **Blinky (Red)**: Aggressive, chases Pacman directly
  - **Pinky (Pink)**: Ambushes, targets ahead of Pacman's path
  - **Inky (Cyan/Blue)**: Unpredictable, uses complex targeting
  - **Clyde (Orange)**: Alternates between chasing and retreating
- **Behavior**: Each ghost has unique AI patterns and movement algorithms
- **Speed**: Slightly slower than Pacman in normal mode
- **Respawn**: Ghosts respawn at the center after being eaten during power-up

---

## Game States

### Idle State
- Game hasn't started yet
- Display welcome screen with instructions
- Show Pacman emoji and game title
- "Start Game" button visible

### Playing State
- Pacman is actively moving through the maze
- Ghosts are chasing Pacman
- Score is being tracked
- Pellets are being eaten
- Lives counter is displayed

### Paused State
- Game is temporarily stopped
- Pacman and ghosts freeze in place
- Current score and lives remain visible
- "Resume" button available

### Power-Up State
- Pacman has eaten a power pellet
- Visual indicator shows power-up is active (timer or color change)
- Ghosts are vulnerable
- Bonus points available for eating ghosts

### Game Over State
- Pacman has been caught by a ghost
- All lives are lost
- Final score is displayed
- "Try Again" button available

### Victory State
- All pellets have been eaten
- Maze is cleared
- Final score is displayed
- "Play Again" button available

---

## Scoring System

| Action | Points |
|--------|--------|
| Eat regular pellet | 10 |
| Eat power pellet | 50 |
| Eat ghost (1st during power-up) | 200 |
| Eat ghost (2nd during power-up) | 400 |
| Eat ghost (3rd during power-up) | 800 |
| Eat ghost (4th during power-up) | 1600 |
| Clear maze | 5000 (bonus) |

**Score Multiplier**: Increases with each level/maze cleared

---

## Difficulty Levels

### Easy Mode
- **Lives**: 5
- **Ghost Speed**: 80% of Pacman speed
- **Power-Up Duration**: 12 seconds
- **Pellet Density**: Standard

### Normal Mode
- **Lives**: 3
- **Ghost Speed**: 90% of Pacman speed
- **Power-Up Duration**: 10 seconds
- **Pellet Density**: Standard

### Hard Mode
- **Lives**: 1
- **Ghost Speed**: 95% of Pacman speed
- **Power-Up Duration**: 6 seconds
- **Pellet Density**: Increased

---

## Maze Design

### Layout
- **Grid Size**: 19 × 21 cells (standard Pacman dimensions)
- **Walls**: Black barriers that block movement
- **Tunnels**: Wraparound passages on left and right edges
- **Ghost House**: Central area where ghosts spawn and respawn

### Pellet Distribution
- **Regular Pellets**: ~240 pellets distributed throughout accessible areas
- **Power Pellets**: 4 pellets placed in the four corners
- **Empty Spaces**: Corridors and open areas for movement

---

## Controls

### Keyboard Controls
- **Arrow Keys**: Move up, down, left, right
- **WASD**: Alternative movement controls
- **Space**: Start game / Pause / Resume
- **R**: Restart current game

### Mobile Controls
- **Swipe**: Swipe in direction to move Pacman
- **Tap**: Pause/Resume game
- **On-Screen D-Pad**: Optional directional buttons

### Touch Gestures
- **Swipe Up/Down/Left/Right**: Change direction
- **Double Tap**: Pause game
- **Tap Center**: Resume game

---

## UI Components

### Header
- Game title: "Pacman"
- Dark mode toggle
- Settings/Options button

### Game Board
- Maze grid with walls and pellets
- Pacman character
- 4 Ghost characters
- Power-up indicator (when active)

### Score Display
- Current score
- Best score (high score)
- Lives remaining (heart icons or counter)
- Pellets remaining counter

### Controls Section
- Pause/Resume button
- Restart button
- Speed selector (if applicable)
- Difficulty selector (before game starts)

### Status Messages
- "Game Over" overlay with final score
- "Victory!" overlay with completion stats
- "Paused" indicator
- Power-up timer display

---

## Technical Implementation

### Canvas Rendering
- Uses HTML5 Canvas for maze and character rendering
- Smooth animation at 60 FPS
- Emoji-based characters (🟡 Pacman, 👻 Ghosts)

### Game Loop
- **Tick Rate**: 120ms per game tick (adjustable)
- **Input Buffering**: Stores up to 2 direction changes per tick
- **Collision Detection**: Grid-based collision system
- **State Management**: React hooks for game state

### Performance Optimization
- Efficient grid-based pathfinding for ghosts
- Minimal re-renders using useRef for game state
- Canvas-based rendering instead of DOM elements
- Debounced input handling

### Data Structure

```javascript
{
  pacman: { x: 9, y: 15 },
  ghosts: [
    { x: 8, y: 9, color: "red", vulnerable: false },
    { x: 9, y: 9, color: "pink", vulnerable: false },
    { x: 8, y: 10, color: "cyan", vulnerable: false },
    { x: 9, y: 10, color: "orange", vulnerable: false }
  ],
  maze: [[...], [...], ...],
  pellets: Set<"x,y">,
  powerPellets: Set<"x,y">,
  score: 0,
  lives: 3,
  status: "playing",
  powerUpActive: false,
  powerUpTimer: 0
}
```

---

## Ghost AI

### Blinky (Red Ghost)
- **Strategy**: Direct chase
- **Target**: Pacman's current position
- **Behavior**: Aggressive, always pursues

### Pinky (Pink Ghost)
- **Strategy**: Ambush
- **Target**: 4 cells ahead of Pacman's direction
- **Behavior**: Tries to cut off Pacman's path

### Inky (Cyan Ghost)
- **Strategy**: Unpredictable
- **Target**: Complex calculation based on Pacman and Blinky positions
- **Behavior**: Varies based on game state

### Clyde (Orange Ghost)
- **Strategy**: Scatter/Chase hybrid
- **Target**: Pacman when far, retreats when close
- **Behavior**: Alternates between aggressive and defensive

---

## Game Progression

### Level System
1. **Level 1**: Standard maze with 4 ghosts
2. **Level 2**: Increased ghost speed (+5%)
3. **Level 3**: Reduced power-up duration (-2 seconds)
4. **Level 4+**: Continues with progressive difficulty

### Progression Mechanics
- Completing a maze advances to the next level
- Score carries over between levels
- Lives reset to starting amount (or carry over based on settings)
- Ghost speeds increase gradually

---

## Audio & Visual Effects

### Sound Effects
- **Pellet Eaten**: Beep sound
- **Power-Up Eaten**: Distinctive "power-up" sound
- **Ghost Eaten**: Bonus sound
- **Game Over**: Sad trombone sound
- **Victory**: Celebratory chime

### Visual Effects
- **Pacman Animation**: Mouth opening/closing while moving
- **Ghost Animation**: Blinking eyes, floating motion
- **Power-Up Mode**: Color inversion or glow effect
- **Pellet Flash**: Subtle pulsing animation
- **Collision**: Screen shake or flash effect

---

## Accessibility Features

### Keyboard Navigation
- Full keyboard support for all controls
- No mouse required to play
- Clear visual indicators for focused elements

### Visual Accessibility
- High contrast mode support
- Colorblind-friendly ghost colors (with labels)
- Large, clear text for scores and messages
- Adjustable game speed

### Mobile Accessibility
- Touch-friendly button sizes (minimum 48×48px)
- Haptic feedback on actions (if supported)
- Responsive layout for all screen sizes
- Swipe gesture support

---

## Settings & Customization

### Game Settings
- **Difficulty**: Easy, Normal, Hard
- **Speed**: Adjustable game speed (0.5x to 2x)
- **Sound**: Toggle sound effects on/off
- **Music**: Toggle background music on/off

### Display Settings
- **Dark Mode**: Toggle dark/light theme
- **Grid Display**: Show/hide maze grid lines
- **Ghost Names**: Show/hide ghost labels
- **Score Display**: Compact or detailed view

---

## Known Issues & Limitations

### Current Limitations
- Ghost AI is simplified compared to original Pacman
- No fruit bonuses (original Pacman feature)
- No level-specific maze variations
- Limited to single-player mode

### Performance Considerations
- Canvas rendering may be slower on older devices
- Touch input has slight latency on some mobile devices
- Power-up timer may drift slightly on low-end devices

---

## Future Enhancements

### Planned Features
- [ ] Multiple maze layouts
- [ ] Fruit bonuses between levels
- [ ] Leaderboard system
- [ ] Multiplayer mode (local)
- [ ] Custom maze editor
- [ ] Replay system
- [ ] Achievements/Badges
- [ ] Sound effects and background music

### Potential Improvements
- Enhanced ghost AI with more sophisticated pathfinding
- Animated transitions between levels
- Tutorial/Help system
- Statistics tracking (games played, best score, etc.)
- Social sharing of scores

---

## File Structure

```
src/components/pacman/
├── PacmanBoard.jsx          # Main game component
├── PacmanGame.jsx           # Game logic and state management
├── constants.js             # Game constants and configuration
├── utils.js                 # Utility functions (collision, pathfinding)
└── styles.css               # Component-specific styles
```

---

## References

- Original Pacman (1980) by Namco
- Game Design Document: Classic Arcade Mechanics
- Canvas API Documentation: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- React Hooks Documentation: https://react.dev/reference/react

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-06-04 | Initial implementation with basic gameplay |
| 1.1 | TBD | Added difficulty levels and settings |
| 1.2 | TBD | Enhanced ghost AI and animations |
| 2.0 | TBD | Multiplayer and leaderboard features |

---

## License

This game is part of the MatchyMatch project and follows the same license terms.

---

## Contact & Support

For issues, suggestions, or contributions, please refer to the main project repository:
- Repository: https://github.com/BarryJF/MatchyMatch
- Issues: https://github.com/BarryJF/MatchyMatch/issues
