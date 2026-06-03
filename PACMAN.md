# 👾 Pacman — Game Guide & Documentation

## Overview

Pacman is a classic arcade game where the player controls a yellow character navigating through a maze, eating pellets while avoiding colorful ghosts. The objective is to clear the maze of all pellets while staying alive and achieving the highest score possible.

---

## Game Mechanics

### Objective
- **Eat all pellets** in the maze to complete the level
- **Avoid ghosts** that patrol the maze
- **Maximize your score** by eating pellets and power-ups
- **Survive** as long as possible

### Controls
- **Arrow Keys** or **WASD** — Move Pacman in four directions (up, down, left, right)
- **Space** — Pause/Resume game
- **R** — Restart current level

### Movement
- Pacman moves continuously in the selected direction
- Movement wraps around maze edges (tunnel exits on opposite side)
- Pacman can only move through open corridors, not walls
- Direction changes queue up for the next available turn

---

## Scoring System

| Action | Points |
|--------|--------|
| Small Pellet | 10 |
| Large Pellet (Power-up) | 50 |
| Ghost (while powered up) | 200, 400, 800, 1600 |
| Completing Level | 500 |
| Bonus (per remaining life) | 100 |

### Score Multiplier
- Eating multiple ghosts in succession while powered up increases points exponentially
- First ghost: 200 pts
- Second ghost: 400 pts
- Third ghost: 800 pts
- Fourth ghost: 1600 pts

---

## Ghosts

### Ghost Types & Behavior

| Ghost | Color | Personality | Behavior |
|-------|-------|-------------|----------|
| Blinky | Red | Aggressive | Directly chases Pacman |
| Pinky | Pink | Ambusher | Tries to intercept Pacman's path |
| Inky | Cyan | Unpredictable | Chases based on Pacman's direction |
| Clyde | Orange | Shy | Alternates between chasing and fleeing |

### Ghost States

#### Chase Mode
- Ghosts actively pursue Pacman
- Each ghost has unique AI patterns
- Ghosts move at consistent speed

#### Scatter Mode
- Ghosts retreat to their home corners
- Occurs periodically throughout the game
- Provides brief respite from pursuit

#### Frightened Mode (Power-up Active)
- Ghosts turn blue and flee from Pacman
- Pacman can eat ghosts for bonus points
- Lasts approximately 6-8 seconds
- Ghosts return to normal behavior when timer expires

#### Eaten Mode
- Ghost eyes return to ghost house
- Ghost regenerates and re-enters maze
- Brief vulnerability window for Pacman

---

## Maze Elements

### Pellets
- **Small Pellets** — Scattered throughout maze (10 pts each)
- **Large Pellets (Power-ups)** — Located in four corners (50 pts each)
  - Activates Frightened Mode for all ghosts
  - Allows Pacman to eat ghosts temporarily
  - Only one power-up effect active at a time

### Walls
- Solid barriers that block movement
- Create maze corridors and strategic chokepoints
- Ghosts cannot pass through walls

### Ghost House
- Central area where ghosts spawn
- Ghosts exit when released into the maze
- Eaten ghosts return here to regenerate

### Tunnels
- Wraparound passages on left and right sides
- Allow quick traversal across maze
- Both Pacman and ghosts can use tunnels

---

## Game Progression

### Levels
- **Level 1** — Introduction, slower ghost speeds
- **Levels 2-4** — Moderate difficulty increase
- **Levels 5+** — Increased ghost speed and reduced power-up duration
- **Level 21+** — Maximum difficulty (ghosts move at near-Pacman speed)

### Difficulty Scaling
- Ghost speed increases with each level
- Power-up duration decreases
- Chase/Scatter timing adjusts
- Maze layout remains consistent

### Lives System
- Player starts with **3 lives**
- Lose a life when caught by a ghost
- Gain extra life at 10,000 points (and every 50,000 thereafter)
- Game Over when all lives are lost

---

## Strategy Tips

### Offensive Play
1. **Use corners** — Trap ghosts in dead ends
2. **Power-up timing** — Save power-ups for when ghosts are close
3. **Ghost sequencing** — Eat multiple ghosts in one power-up for bonus points
4. **Pellet patterns** — Clear edges first, work toward center

### Defensive Play
1. **Avoid clusters** — Don't get surrounded by multiple ghosts
2. **Use tunnels** — Escape through wraparound passages
3. **Predict patterns** — Learn ghost AI and anticipate movements
4. **Safe zones** — Identify areas where ghosts rarely venture

### Advanced Techniques
1. **Cornering** — Use walls to create escape routes
2. **Baiting** — Lead ghosts into traps
3. **Tunnel escapes** — Use tunnels to break pursuit chains
4. **Power-up farming** — Maximize ghost eating during power-up windows

---

## Game States

### Start Screen
- Display high score
- Show instructions
- "Press SPACE to Start" prompt

### Playing
- Maze with Pacman and ghosts
- Current score display
- Lives remaining (heart icons)
- Level indicator

### Pause Screen
- Game frozen
- "PAUSED" overlay
- "Press SPACE to Resume" prompt

### Level Complete
- "LEVEL COMPLETE" message
- Score and bonus points
- Countdown to next level
- Brief ghost animation

### Game Over
- "GAME OVER" message
- Final score
- High score comparison
- "Press SPACE to Restart" prompt

---

## Audio & Visual Effects

### Sound Effects
- **Waka-waka** — Pellet eating sound (loops while moving)
- **Power-up** — Ascending tone when eating power pellet
- **Ghost eaten** — Descending tone
- **Death** — Sad trombone sound
- **Level complete** — Victory fanfare

### Visual Effects
- **Pellet flash** — Pellets blink when low
- **Ghost eyes** — Visible when ghosts are eaten
- **Pacman animation** — Mouth opens/closes while moving
- **Ghost flashing** — Blue ghosts flash when power-up ending
- **Screen flash** — Brief flash on level complete

---

## Variations & Modes

### Classic Mode
- Standard Pacman gameplay
- Original maze layout
- Traditional ghost AI

### Endless Mode
- Continuous level progression
- Increasing difficulty
- No level cap

### Time Attack
- Complete maze within time limit
- Bonus points for remaining time
- Leaderboard tracking

### Maze Variations
- Different maze layouts per level
- Symmetrical and asymmetrical designs
- Themed mazes (seasonal, special events)

---

## Historical Context

Pacman debuted in 1980 as one of the first major arcade hits. Created by Namco, the game revolutionized the industry by introducing:
- Character-driven gameplay
- Personality and charm in game design
- Strategic depth beyond simple reflexes
- Iconic, recognizable protagonist

The game remains culturally significant and has spawned numerous sequels, spin-offs, and adaptations across multiple platforms and decades.

---

## Fun Facts

- 🎮 Pacman's original name was "Puck Man" (changed to avoid vandalism of arcade cabinets)
- 👻 The ghosts have individual names and personalities in Japanese: Akabei, Pinky, Aosuke, and Guzuta
- 🌟 The game has a hidden "kill screen" at level 256 due to integer overflow
- 🏆 The first perfect Pacman game (all pellets, all ghosts eaten) was achieved in 1999
- 🎵 The iconic "waka-waka" sound is created by two sine waves at different frequencies
- 🍒 Bonus fruits appear in later levels (cherries, strawberries, oranges, apples, etc.)

---

## Getting Started

1. **Load the game** — Open Pacman in your browser or arcade cabinet
2. **Read the instructions** — Familiarize yourself with controls
3. **Start playing** — Press SPACE to begin
4. **Master the basics** — Learn ghost patterns and maze navigation
5. **Improve your score** — Practice strategy and timing
6. **Compete** — Challenge yourself and others for high scores

---

## Resources

- **Official Namco Documentation** — Classic arcade manual
- **Strategy Guides** — Community-created walkthroughs
- **Speedrun Community** — Competitive play records
- **Emulation** — Play classic versions online
- **Modern Adaptations** — Google Doodle, mobile versions, and more

---

**Enjoy the game! 👾🎮**
