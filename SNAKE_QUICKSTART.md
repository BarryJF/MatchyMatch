# Snake Game Quick Start Guide

## Getting Started

### How to Play

1. **Start the Game**
   - Click "Start Game" button or press **Space**
   - Snake appears in the center of the board

2. **Move the Snake**
   - Use **Arrow Keys** or **WASD** to change direction
   - On mobile: **Swipe** in the direction you want to go
   - Or use the **D-Pad** buttons on screen

3. **Eat Food**
   - Move your snake's head to the apple (🍎)
   - Each apple eaten = **10 points**
   - Snake grows by one segment

4. **Avoid Obstacles**
   - Don't hit the walls (snake wraps around)
   - Don't bite your own tail
   - Game Over if you collide with yourself

5. **Pause & Resume**
   - Press **Space** to pause
   - Press **Space** again to resume
   - Or click the **Pause** button

6. **Restart**
   - Press **R** or click **Restart** button
   - Starts a fresh game

## Game Controls

### Keyboard
| Key | Action |
|-----|--------|
| ↑ Arrow Up | Move up |
| ↓ Arrow Down | Move down |
| ← Arrow Left | Move left |
| → Arrow Right | Move right |
| W | Move up |
| A | Move left |
| S | Move down |
| D | Move right |
| Space | Start/Pause/Resume |
| R | Restart |

### Mobile
| Gesture | Action |
|---------|--------|
| Swipe Up | Move up |
| Swipe Down | Move down |
| Swipe Left | Move left |
| Swipe Right | Move right |
| Tap D-Pad | Use directional buttons |
| Tap Screen | Pause |

## Game Modes

### Speed Levels

Select your difficulty before starting:

- **Chill** 🐢
  - Slowest speed (180ms per move)
  - Best for learning
  - Easiest to control

- **Normal** ⚡
  - Medium speed (120ms per move)
  - Default difficulty
  - Balanced challenge

- **Fast** 🚀
  - Fastest speed (70ms per move)
  - Most challenging
  - Requires quick reflexes

## Scoring System

| Action | Points |
|--------|--------|
| Eat apple | +10 |
| Best score | Tracked |

## Game States

### Idle
- Game hasn't started yet
- Click "Start Game" to begin

### Playing
- Snake is moving
- Eat apples to grow
- Avoid collisions

### Paused
- Game is frozen
- Click "Resume" to continue
- Score and position saved

### Game Over
- Snake hit itself or wall
- Final score displayed
- Click "Try Again" to restart

### Won
- Snake filled entire board (400 segments)
- Perfect score achieved
- Click "Play Again" for new game

## Tips & Tricks

### Beginner Tips
1. **Start Slow**: Use "Chill" mode to learn
2. **Plan Ahead**: Think 2-3 moves ahead
3. **Use Edges**: Keep snake near the edge
4. **Avoid Corners**: Corners are dangerous
5. **Pause Often**: Use pause to plan complex moves

### Intermediate Tips
1. **Create Loops**: Form circular patterns
2. **Control Speed**: Switch to "Normal" mode
3. **Tail Following**: Keep track of your tail
4. **Food Priority**: Eat food that doesn't trap you
5. **Space Management**: Keep open areas

### Advanced Tips
1. **Speed Mastery**: Play on "Fast" mode
2. **Perfect Patterns**: Fill the board systematically
3. **Minimal Moves**: Eat all food with fewest moves
4. **Endgame Strategy**: Plan the final moves carefully
5. **High Scores**: Aim for 400 points (perfect game)

## Common Mistakes

❌ **Reversing Direction**
- Can't go directly backward
- Queue prevents 180° turns
- Plan your moves carefully

❌ **Trapping Yourself**
- Don't box yourself in
- Always keep escape routes
- Think ahead

❌ **Rushing**
- Don't play too fast
- Use pause to plan
- Speed comes with practice

❌ **Ignoring Tail**
- Remember where your tail is
- It takes time to disappear
- Plan around it

## Scoring Strategies

### Quick Score
- Eat apples as fast as possible
- Focus on speed over strategy
- Good for "Chill" mode

### High Score
- Plan efficient routes
- Minimize wasted moves
- Maximize apples eaten

### Perfect Game
- Fill entire board
- Eat all 400 segments worth
- Requires perfect planning

## Difficulty Progression

### Session 1-2
- Play on "Chill" mode
- Learn controls
- Get comfortable with mechanics

### Session 3-5
- Switch to "Normal" mode
- Practice planning ahead
- Aim for 100+ points

### Session 6+
- Try "Fast" mode
- Develop advanced strategies
- Compete for high scores

## Troubleshooting

### Snake Not Moving
- Check if game is paused
- Try pressing Space to resume
- Restart the game

### Controls Not Responding
- Make sure game is playing (not paused)
- Try different control method
- Refresh the page

### Score Not Updating
- Check if snake actually ate food
- Verify collision detection
- Try restarting

### Game Freezing
- Pause and resume
- Restart the game
- Refresh the page

## Best Practices

✅ **Do**
- Start on "Chill" mode
- Use pause to plan
- Practice regularly
- Learn from mistakes
- Have fun!

❌ **Don't**
- Rush into "Fast" mode
- Ignore your tail
- Box yourself in
- Give up after one loss
- Play when tired

## Achievements

### Milestones
- 🎯 First Apple: Eat your first food
- 🐍 Growing: Reach 5 segments
- 🌟 Score 50: Earn 50 points
- 🏆 Score 100: Earn 100 points
- 👑 Perfect Game: Fill entire board

## Leaderboard Tips

### Getting on the Leaderboard
1. Play consistently
2. Master one speed level
3. Develop winning strategies
4. Practice regularly
5. Learn from top players

### Competing
- Compare scores with friends
- Try different strategies
- Play multiple sessions
- Track your progress
- Celebrate improvements

## Advanced Techniques

### The Loop Strategy
- Create a circular path
- Snake follows the loop
- Maximizes eating space
- Requires planning

### The Spiral Strategy
- Start from outside
- Spiral inward
- Fills board systematically
- Best for perfect games

### The Edge Strategy
- Keep snake near edges
- Use walls as guides
- Minimizes collision risk
- Good for beginners

## FAQ

**Q: Can I change speed during gameplay?**
A: No, speed is locked during play. Pause and restart to change.

**Q: What happens if I hit the wall?**
A: Snake wraps around to the opposite side (no collision).

**Q: Can I go backwards?**
A: No, the game prevents 180° turns for safety.

**Q: Is there a time limit?**
A: No, play at your own pace.

**Q: Can I save my game?**
A: No, but your best score is tracked during the session.

**Q: How do I get a perfect score?**
A: Fill the entire 20x20 board (400 segments) without dying.

**Q: Can I play offline?**
A: Yes, the game works completely offline.

**Q: Is there multiplayer?**
A: Not in the current version, but it's a planned feature.

## Resources

- [Main Snake Guide](./SNAKE.md) - Full game documentation
- [Implementation Guide](./SNAKE_IMPLEMENTATION.md) - Technical details
- [Game Picker](./src/components/GamePicker.jsx) - Game selection

## Have Fun! 🐍

Remember, Snake is all about practice and strategy. Start slow, learn the mechanics, and gradually increase the difficulty. Most importantly, have fun and enjoy the classic arcade experience!

---

*Last Updated: 2024*
