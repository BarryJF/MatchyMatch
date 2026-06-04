# Checkers Game Guide

## Overview

Checkers is a classic strategy board game where two players compete to capture all of their opponent's pieces or block them from moving. The game is played on an 8×8 board with alternating light and dark squares, using only the dark squares for gameplay.

## Game Mechanics

### Objective
- **Primary Goal**: Capture all opponent pieces or block them from moving
- **Secondary Goal**: Promote pieces to kings by reaching the opposite end of the board
- **Strategy**: Control the board and force opponent into disadvantageous positions

### Controls
- **Click/Tap**: Select a piece to move
- **Click/Tap**: Select destination square to move the piece
- **Space**: Pass turn (if no moves available)
- **R**: Restart game
- **Esc**: Return to game picker

### Scoring System
- **Piece Captured**: 1 point
- **King Promotion**: 5 bonus points
- **Game Win**: 10 points
- **Piece Value**: Regular piece = 1, King = 3

## Game Elements

### Board
- 8×8 grid with alternating light and dark squares
- Only dark squares are used for gameplay
- Pieces can only move on dark squares
- Total of 32 playable squares

### Pieces
- **Regular Piece**: Moves diagonally forward only
  - Can move one square diagonally forward
  - Can capture opponent pieces by jumping over them
  - Becomes a king upon reaching the opposite end

- **King**: Moves diagonally in any direction
  - Can move one square diagonally in any direction (forward or backward)
  - Can capture opponent pieces by jumping over them in any direction
  - Indicated by a crown symbol or different appearance

### Players
- **Red Player**: Starts at the top of the board (rows 0-2)
- **Black Player**: Starts at the bottom of the board (rows 5-7)
- Players alternate turns

## Game States

### Starting State
- Red pieces positioned in rows 0-2
- Black pieces positioned in rows 5-7
- 12 pieces per player
- Red player goes first
- Score: 0-0
- No pieces selected

### Active Gameplay
- Current player selects a piece
- Valid moves are highlighted
- Player moves piece to valid destination
- If capture is possible, piece must capture (forced capture rule)
- Turn passes to opponent

### Capture State
- Piece jumps over opponent piece
- Opponent piece is removed from board
- If additional captures are available with same piece, must continue capturing (multi-jump)
- Otherwise, turn passes to opponent

### King Promotion
- Regular piece reaches opposite end of board
- Piece is promoted to king
- King gains movement and capture abilities in all diagonal directions
- Bonus points awarded

### Game Over
- All opponent pieces captured
- Opponent has no legal moves available
- Final score displayed
- Option to play again

## Movement Rules

### Regular Piece Movement
- Moves diagonally forward one square
- Cannot move backward
- Cannot move to occupied squares
- Cannot move off the board

### Regular Piece Capture
- Jumps diagonally over opponent piece
- Must land on empty square beyond opponent piece
- Opponent piece is removed
- Can only capture forward

### King Movement
- Moves diagonally one square in any direction (forward or backward)
- Cannot move to occupied squares
- Cannot move off the board

### King Capture
- Jumps diagonally over opponent piece in any direction
- Must land on empty square beyond opponent piece
- Opponent piece is removed
- Can capture in any direction

### Forced Capture Rule
- If a capture is available, the player must capture
- If multiple captures are available, player can choose which to make
- If a piece can make multiple jumps, it must continue jumping until no more captures available

## Difficulty Levels

### Easy
- AI makes random legal moves
- No strategic planning
- Good for learning the rules

### Medium
- AI evaluates piece safety
- Prefers capturing opponent pieces
- Attempts to promote pieces to kings
- Basic strategy

### Hard
- AI uses minimax algorithm
- Evaluates board position
- Plans multiple moves ahead
- Attempts to control center of board
- Prioritizes king promotion

## Strategy Tips

1. **Control the Center**: Pieces in the center are harder to capture
2. **Protect Your Pieces**: Avoid leaving pieces undefended
3. **Create Chains**: Set up multiple capture opportunities
4. **Promote Pieces**: Getting pieces to the opposite end creates powerful kings
5. **Sacrifice Strategy**: Sometimes sacrificing a piece leads to better position
6. **Defensive Play**: Block opponent pieces from advancing
7. **Edge Pieces**: Pieces on edges are safer from capture
8. **Back Row**: Keep back row defended to prevent easy king promotion

## Winning Conditions

- **Capture All Pieces**: Remove all opponent pieces from board
- **Block All Moves**: Opponent has no legal moves available
- **Resignation**: Opponent concedes the game

## Losing Conditions

- **All Pieces Captured**: All your pieces removed from board
- **No Legal Moves**: No valid moves available and opponent pieces remain
- **Resignation**: You concede the game

## Historical Context

Checkers (also known as Draughts) is believed to have originated in southern France around the 12th century as a combination of Chess and Alquerque. The modern version played on an 8×8 board became standardized in the 15th century.

### Key Milestones
- **12th Century**: Game invented in southern France
- **15th Century**: Modern 8×8 board version standardized
- **1847**: First checkers world championship
- **1989**: Computer program Chinook defeats world champion
- **2007**: Checkers "weakly solved" - with perfect play, game is a draw
- **Present**: Still played competitively worldwide

## Variations

### International Draughts
- Played on 10×10 board
- 20 pieces per player
- More complex strategy
- Popular in Europe

### English Draughts
- Played on 8×8 board (standard)
- 12 pieces per player
- Simpler rules than International Draughts

### Pool Checkers
- Pieces can move backward as regular pieces
- More aggressive gameplay
- Faster game pace

### Suicide Checkers
- Goal is to lose all your pieces
- Reverse objective
- Unique strategic challenges

## Game Mechanics Details

### Turn Structure
1. Current player selects piece
2. Valid moves are highlighted
3. Player selects destination
4. Piece moves to destination
5. If capture occurred and more captures available, continue turn
6. Otherwise, turn passes to opponent

### Capture Mechanics
- Piece must jump over opponent piece
- Must land on empty square
- Opponent piece is removed
- If multiple jumps available, must continue
- Cannot jump backward with regular piece

### Board Representation
- 8×8 grid (64 squares)
- Only 32 dark squares used
- Rows numbered 0-7 (top to bottom)
- Columns numbered 0-7 (left to right)
- Pieces stored with position and type (regular/king)

### AI Opponent
- Evaluates all legal moves
- Scores each move based on:
  - Piece safety
  - Capture opportunities
  - King promotion chances
  - Board control
- Selects highest-scoring move

## Advanced Features (Optional)

### Leaderboard System
- Track wins and losses
- Win percentage
- Games played
- Difficulty level tracking

### Move History
- Display previous moves
- Allow move review
- Undo functionality (optional)

### Sound and Music
- Move sound effect
- Capture sound effect
- King promotion sound
- Game over sound
- Background music

### Visual Effects
- Piece selection highlight
- Valid move indicators
- Capture animation
- King promotion animation
- Piece movement animation

### Statistics
- Total games played
- Win/loss record
- Total pieces captured
- Total pieces lost
- Average game length

## Fun Facts

- Checkers is one of the oldest games still widely played
- The game has been "weakly solved" - with perfect play, it's always a draw
- Checkers has fewer possible positions than Chess but is still complex
- The game is known as "Draughts" in many countries
- Marion Tinsley was the greatest checkers player, winning 45 consecutive games
- Checkers is played competitively in tournaments worldwide
- The game teaches strategic thinking and planning skills

## Conclusion

Checkers remains a timeless classic that combines simple rules with deep strategic gameplay. Its elegant design and challenging AI make it suitable for players of all skill levels. Whether you're learning the basics or competing at a high level, Checkers offers endless hours of engaging gameplay and mental challenge.

---

*Last Updated: 2024*
