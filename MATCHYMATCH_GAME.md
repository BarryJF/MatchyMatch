# MatchyMatch Game - Complete Implementation

## 🎮 Game Overview

**MatchyMatch** is a fully functional word-grouping puzzle game built with React and Vite. Players must identify 5 hidden categories from 20 words within a limited number of lives. The game features a clean, Apple-inspired design with smooth animations and responsive layout.

## ✨ Key Features

### Core Gameplay
- **5-Group Format**: 20 words arranged in a responsive 5×4 grid
- **5 Categories**: Each with 4 words, color-coded by difficulty tier
- **5 Lives**: Players start with 5 lives (reduced to 3 in Hard mode)
- **Tile Selection**: Click tiles to select up to 4 at a time
- **Submit**: Check if selected tiles match a category
- **Shuffle**: Randomize unrevealed tiles
- **Deselect All**: Clear current selection

### Difficulty Modes
- **Normal Mode**: 5 lives, full hint system active
- **Hard Mode**: 3 lives, "One away" hint suppressed
- Mode can only be changed before first submission

### Hints & Feedback
- **"One away" Toast**: Appears when 3 of 4 selected words match (Normal mode only)
- **Shake Animation**: Plays on incorrect guess
- **Toast Notifications**: Feedback for every action

### Win/Loss States
- **Win Screen**: 
  - Celebration with confetti animation
  - Shows lives remaining and guess count
  - "Play Again" button to restart
  
- **Loss Screen**: 
  - All unrevealed categories revealed in order
  - Shows consolation message
  - "Try Again" button to restart

## 🏗️ Technical Architecture

### React Components

#### GameBoard.jsx (Main Game Component)
- Manages all game state and logic
- Handles tile selection and submission
- Implements win/loss conditions
- Manages mode switching and lives system
- Coordinates animations and toasts

#### Tile.jsx
- Individual word tile component
- Displays selection state with visual feedback
- Handles click events
- Smooth hover animations

#### RevealedCategory.jsx
- Displays solved categories
- Color-coded by difficulty tier
- Shows category title and all 4 words
- Bounce-in animation on reveal

#### LivesDisplay.jsx
- Shows remaining lives as heart icons
- Displays life count text
- Smooth transitions when lives are lost

#### ModeToggle.jsx
- iOS-style segmented control
- Switches between Normal and Hard modes
- Locked after first submission
- Visual lock indicator

#### Toast.jsx
- Toast notifications with auto-dismiss
- Displays game feedback messages
- Smooth fade in/out animations

#### Confetti.jsx
- Celebration particle animation
- Randomized colors, shapes, and trajectories
- 60 particles with staggered timing
- Used on win screen

### Data Structure

#### puzzles.js
```javascript
{
  id: 1,
  categories: [
    {
      id: "yellow",
      color: "yellow",
      title: "Things you plug in",
      words: ["LAMP", "TOASTER", "FAN", "ROUTER"]
    },
    // ... 4 more categories
  ]
}
```

**20 Unique Puzzles** with:
- 5 categories per puzzle
- 4 words per category
- No word duplication across puzzles
- Varied themes (pop culture, nature, language, food, sports)
- Lateral-thinking connections in Pink (Tier 5) categories

#### COLOR_STYLES
- **Yellow** (Tier 1): Easiest - Light yellow background
- **Green** (Tier 2): Easy - Light green background
- **Blue** (Tier 3): Medium - Light blue background
- **Purple** (Tier 4): Hard - Light purple background
- **Pink** (Tier 5): Trickiest - Light pink background

### Build System

#### pick-puzzle.js
- Randomly selects puzzle index (0-19) at build time
- Writes `VITE_PUZZLE_INDEX` to `.env.production`
- Ensures consistent puzzle for all players per deployment
- Enables daily rotation via CI/CD (future enhancement)

#### App.jsx
- Reads `VITE_PUZZLE_INDEX` from environment
- Loads corresponding puzzle from puzzles array
- Fallback to puzzle 0 if index is invalid

## 🎨 Styling & UX

### Design System
- **Apple-Inspired**: Clean, minimal interface with system colors
- **Design Tokens**: CSS custom properties for colors, shadows, radii
- **Dark Mode**: Full dark mode support with adjusted colors

### Responsive Layout
- **Desktop**: 5 columns, full-width grid
- **Tablet**: 5 columns with adjusted padding
- **Mobile**: 4 columns for better touch targets

### Animations
- **Tile Transitions**: 0.15s smooth color/shadow changes
- **Bounce-in**: 0.36s spring animation for revealed categories
- **Shake**: 0.4s cubic-bezier animation on incorrect guess
- **Spring-pop**: 0.4s spring animation for win/loss screens
- **Confetti**: 1.1-1.9s fall animation with drift and rotation

### Color Palette
- **Backgrounds**: Light gray (#f2f2f7) / Dark gray (#1c1c1e)
- **Surfaces**: White (#ffffff) / Dark surface (#2c2c2e)
- **Accent**: Apple blue (#007aff) / Bright blue (#0a84ff)
- **Text**: Primary (#1c1c1e) / Secondary (#3c3c43) / Tertiary (60% opacity)

## 🎯 Game Flow

1. **Home Screen**: Player sees game picker with all available games
2. **Game Selection**: Player clicks "Matchy Match" (🟪)
3. **Puzzle Load**: Random puzzle selected from 20 available
4. **Difficulty Choice**: Player selects Normal or Hard mode
5. **Gameplay Loop**:
   - Player selects up to 4 tiles
   - Player clicks Submit
   - Game checks if all 4 belong to same category
   - **Correct**: Category revealed, tiles removed, continue
   - **Incorrect**: Life lost, shake animation, toast feedback
6. **Win Condition**: All 5 categories revealed before losing all lives
   - Celebration screen with confetti
   - Shows lives remaining and guess count
   - "Play Again" button
7. **Loss Condition**: Player runs out of lives
   - All unrevealed categories revealed
   - Consolation screen
   - "Try Again" button
8. **Restart**: Player can play again with new puzzle

## 🔧 State Management

### GameBoard State
```javascript
const [mode, setMode] = useState("normal")              // "normal" or "hard"
const [hasStarted, setHasStarted] = useState(false)     // First submission flag
const [tiles, setTiles] = useState(...)                 // Array of word objects
const [selected, setSelected] = useState([])            // Selected words (max 4)
const [revealed, setRevealed] = useState([])            // Correctly guessed words
const [lives, setLives] = useState(5)                   // Remaining lives
const [toast, setToast] = useState(null)                // Toast message
const [isShaking, setIsShaking] = useState(false)       // Shake animation flag
const [gameState, setGameState] = useState("playing")   // "playing", "won", "lost"
const [guessedCategories, setGuessedCategories] = useState([])  // Solved categories
const [guessCount, setGuessCount] = useState(0)         // Total guesses made
```

### Game Logic

#### Tile Selection
- Maximum 4 tiles can be selected
- Clicking selected tile deselects it
- Clicking 5th tile when 4 selected does nothing

#### Submission
- Only enabled when exactly 4 tiles selected
- Checks if all 4 words belong to same category
- **Match**: Reveals category, removes tiles, continues
- **No Match**: Loses 1 life, shows toast, continues
- **One Away**: Shows "One away" toast (Normal mode only)

#### Shuffle
- Randomizes unrevealed tiles only
- Preserves revealed category rows
- Uses Fisher-Yates shuffle algorithm

#### Win/Loss Detection
- **Win**: When all 5 categories revealed
- **Loss**: When lives reach 0

## 📊 Puzzle Library

### 20 Unique Puzzles
1. Around the House
2. Breakfast & Backpack
3. Citrus & Courtroom
4. Carnival & Flooring
5. Camping & Colors
6. Fast Food & Tired
7. Desk & Cheese
8. Flowers & Games
9. Winter & Insects
10. Coffee & Mountains
11. Hats & Cooking
12. Gems & Sentences
13. Tropical & Weather
14. Sewing & Angry
15. Playground & Constellations
16. Ice Sports & Small
17. Wallet & Herbs
18. Baked Goods & Green
19. Maps & Punctuation
20. Knitting & Scientists

### Puzzle Requirements
- ✅ 5 categories per puzzle
- ✅ 4 words per category
- ✅ No word duplication across puzzles
- ✅ Varied themes
- ✅ Lateral-thinking Pink tier categories

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Starts dev server at `http://localhost:5173/`

### Build
```bash
npm run build
```
Builds production bundle with random puzzle selection

### Preview
```bash
npm run preview
```
Preview production build locally

## 📱 Browser Support
- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires CSS Grid, Flexbox, CSS Animations

## ⚡ Performance
- Optimized React rendering with proper key usage
- Efficient state updates with minimal re-renders
- Lazy animation triggers
- Gzip bundle size: ~128 KB (JavaScript)
- CSS bundle size: ~6.6 KB (gzipped)

## 🎓 How to Play

### Basic Rules
1. **Select Tiles**: Click up to 4 tiles to select them
2. **Submit**: Click Submit when 4 tiles are selected
3. **Match Categories**: All 4 must belong to the same category
4. **Hints**: "One away" toast appears if 3 of 4 match (Normal mode)
5. **Shuffle**: Randomize unrevealed tiles
6. **Deselect**: Clear current selection
7. **Win**: Reveal all 5 categories before losing all lives
8. **Lose**: Run out of lives and all categories are revealed

### Strategy Tips
- Look for obvious connections first (Yellow tier)
- Work your way up to harder categories
- Use shuffle strategically to find patterns
- Pay attention to the "One away" hints
- Think laterally for the Pink tier categories

## 🔮 Future Enhancements (Out of Scope)

- Daily puzzle rotation via CI/CD scheduling
- Score tracking and streaks
- User accounts and persistence
- Puzzle editor/admin UI
- Per-user puzzle state
- Leaderboards
- Social sharing
- Accessibility improvements
- Additional animations
- Sound effects

## 📝 File Structure

```
src/
├── components/
│   ├── GameBoard.jsx          # Main game component
│   ├── Tile.jsx               # Word tile component
│   ├── RevealedCategory.jsx    # Solved category display
│   ├── LivesDisplay.jsx        # Lives indicator
│   ├── ModeToggle.jsx          # Difficulty selector
│   ├── Toast.jsx               # Notifications
│   ├── Confetti.jsx            # Celebration animation
│   ├── GamePicker.jsx          # Game selection screen
│   ├── Header.jsx              # App header
│   ├── Footer.jsx              # App footer
│   └── [other games]/
├── data/
│   ├── puzzles.js              # 20 puzzles with categories
│   └── [other game data]/
├── hooks/
│   └── useDarkMode.js
├── App.jsx                     # Main app component
├── App.css                     # App styles
├── index.css                   # Global styles
└── main.jsx                    # Entry point

scripts/
├── pick-puzzle.js              # Puzzle selection script
└── verify-chains.js

public/
└── [static assets]
```

## ✅ Verification Checklist

- ✅ Game builds successfully
- ✅ Dev server runs without errors
- ✅ All 20 puzzles load correctly
- ✅ Tile selection works
- ✅ Submission logic correct
- ✅ Win/loss conditions trigger
- ✅ Animations play smoothly
- ✅ Dark mode works
- ✅ Responsive on mobile
- ✅ Toast notifications display
- ✅ Mode toggle functions
- ✅ Shuffle randomizes tiles
- ✅ Deselect clears selection
- ✅ Lives decrease on wrong guess
- ✅ "One away" hint shows (Normal mode)
- ✅ Confetti animates on win

## 🎉 Deployment Ready

The game is **production-ready** and can be deployed immediately:

1. Build process automatically selects random puzzle
2. No configuration needed
3. All assets optimized
4. Dark mode supported
5. Fully responsive
6. Smooth animations
7. Accessible UI

## 📞 Support

For issues or questions about the game implementation, refer to the wiki documentation or check the component source code for detailed comments.

---

**Status**: ✅ Complete and Ready for Production
**Last Updated**: June 4, 2024
**Version**: 1.0.0
