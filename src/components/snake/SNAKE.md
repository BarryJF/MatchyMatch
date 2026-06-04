# Snake Game Documentation

## Overview

Snake is a classic arcade-style game where players control a growing snake to eat food while avoiding collisions with itself. The game features a 20×20 grid, smooth animations, and multiple difficulty levels.

---

## Game Mechanics

### Objective
- **Eat apples** 🍎 to grow your snake and increase your score
- **Avoid collisions** with your own body
- **Fill the board** to win (optional challenge)

### Scoring
- Each apple eaten: **+10 points**
- Perfect game (filling entire board): **400 points** (20×20 grid)

### Win Condition
- Fill the entire 20×20 grid with your snake body (all 400 cells)
- Displays victory screen with trophy emoji 🏆

### Loss Condition
- Snake collides with its own body
- Displays game over screen with skull emoji 💀

---

## Controls

### Keyboard
- **Arrow Keys** or **WASD** — Change direction (Up, Down, Left, Right)
- **Space** — Start game / Pause / Resume
- **Tap/Click** — Pause (on mobile)

### Mobile / Touch
- **Swipe** — Change direction (swipe in desired direction)
- **Tap** — Pause/Resume
- **D-Pad Buttons** — Alternative direction control (shown during gameplay)

### Game Controls
- **Start Game** — Begin a new game
- **Pause** — Pause the current game
- **Resume** — Resume from pause
- **Restart** — Start a new game immediately

---

## Difficulty Levels

Three speed presets are available:

| Speed  | Ticks/Second | Difficulty |
|--------|--------------|-----------|
| Chill  | ~5.5 ticks/s | Easiest   |
| Normal | ~8.3 ticks/s | Medium    |
| Fast   | ~14.3 ticks/s | Hardest   |

**Note:** Speed can only be changed when the game is idle (not playing or paused).

---

## Game States

### Idle
- Initial state before game starts
- Shows welcome screen with instructions
- Speed can be adjusted

### Playing
- Snake is moving and responding to input
- Score and best score are displayed
- D-pad and pause controls are visible

### Paused
- Game is temporarily stopped
- Snake position and board state are preserved
- Can resume or restart

### Won
- Snake has filled the entire board
- Displays final score and trophy
- Offers "Play Again" option

### Lost
- Snake collided with itself
- Displays final score and skull
- Offers "Try Again" option

---

## Visual Design

### Canvas Rendering
- **Grid Size:** 20×20 cells (400px × 400px at default scale)
- **Cell Size:** 20px per cell
- **Background:** Light (#f2f2f7) or dark (#1c1c1e) based on theme
- **Grid Lines:** Subtle, semi-transparent lines for visual reference

### Snake Appearance
- **Head:** Rounded square with gradient (purple to blue)
- **Body:** Rounded squares with gradient, fading toward tail
- **Eyes:** White circles with black pupils, oriented toward movement direction
- **Opacity:** Head at full opacity, body fades toward tail

### Food
- **Emoji:** 🍎 (Apple)
- **Position:** Centered in cell
- **Placement:** Random empty cell on grid

### UI Elements
- **Score Badge:** Current score and best score in rounded containers
- **Speed Picker:** Three speed buttons (Chill, Normal, Fast)
- **Status Overlay:** Modal with game state information and actions
- **D-Pad:** Four directional buttons for mobile control

---

## Technical Implementation

### Constants
```javascript
COLS = 20          // Grid columns
ROWS = 20          // Grid rows
CELL = 20          // Pixels per cell
```

### Direction System
- Directions stored as vectors: `{ x, y }`
- Opposite direction validation prevents 180° turns
- Direction queue buffers up to 2 inputs per tick for responsive controls

### Collision Detection
- **Self-collision:** Check if new head position matches any body segment
- **Wrapping:** Snake wraps around grid edges (toroidal topology)
- **Food collision:** Check if head position matches food position

### State Management
- **stateRef:** Persistent game state (snake, direction, food, score, status)
- **renderState:** React state for triggering re-renders
- **dirQueueRef:** Buffer for queued direction changes
- **touchStartRef:** Track touch start position for swipe detection

### Rendering
- Canvas 2D context for efficient drawing
- Gradient fills for visual depth
- Rounded rectangles for smooth appearance
- Eyes positioned based on current direction

---

## Features

### Responsive Design
- Scales to fit mobile and desktop screens
- Touch-friendly controls with D-pad
- Swipe gestures for direction input
- Maintains aspect ratio on all devices

### Dark Mode Support
- Automatically adapts to system theme
- Light background (#f2f2f7) or dark (#1c1c1e)
- Subtle grid lines adjust for visibility

### Input Buffering
- Queues up to 2 direction changes per game tick
- Prevents missed inputs during fast gameplay
- Validates against opposite directions

### Best Score Tracking
- Persists best score during session
- Updates whenever score exceeds previous best
- Displayed in score badge

### Smooth Animations
- Canvas rendering at game tick rate
- Gradient effects for depth
- Smooth eye movement with direction changes

---

## Game Flow

1. **Start** → Display idle screen with instructions
2. **Player selects speed** → Speed can be changed before game starts
3. **Player starts game** → Snake begins moving right, game enters playing state
4. **Player controls snake** → Input buffering allows responsive direction changes
5. **Snake eats food** → Score increases, snake grows, new food spawns
6. **Game continues** → Repeat steps 4-5 until win or loss
7. **Win/Loss** → Display appropriate end screen with score
8. **Play Again** → Return to step 1

---

## Edge Cases & Behavior

### Direction Validation
- Cannot reverse into opposite direction (prevents instant death)
- Queued directions are validated against current direction
- Invalid directions are silently ignored

### Wrapping Behavior
- Snake wraps around grid edges using modulo arithmetic
- Head position wraps in both X and Y dimensions
- Enables strategic play around edges

### Food Spawning
- New food spawns in random empty cell
- Ensures food never spawns on snake body
- Guaranteed to find empty cell until board is full

### Perfect Game
- Winning condition triggers when snake fills all 400 cells
- Displays special "You Win!" screen with trophy
- Score is 400 (40 apples × 10 points each)

---

## Browser Compatibility

- **Canvas 2D:** Requires modern browser with canvas support
- **Touch Events:** Mobile swipe and touch controls
- **Keyboard Events:** Arrow keys and WASD support
- **CSS Grid/Flexbox:** Responsive layout support

---

## Performance Considerations

- Canvas rendering optimized for 60 FPS display
- Game tick rate independent of display refresh rate
- Efficient collision detection using Set for occupied cells
- Minimal state updates to reduce re-renders

---

## Future Enhancements

Potential improvements for future versions:
- Sound effects (eating, collision, win/loss)
- Obstacles or power-ups
- Leaderboard / high score persistence
- Multiplayer mode
- Custom grid sizes
- Theme customization
- Replay system
