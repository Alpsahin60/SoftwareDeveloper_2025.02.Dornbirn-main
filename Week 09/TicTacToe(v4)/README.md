# Tic-Tac-Toe

A polished Tic-Tac-Toe game built with vanilla JavaScript and ES6 modules — featuring two-player support, win detection across all 8 combinations, draw handling and an animated UI.

## Features

- Two-player mode (X vs O)
- Win detection for all 8 combinations (rows, columns, diagonals)
- Draw detection
- Animated winning highlight
- Player profile display
- Restart and draw buttons
- Modular codebase split across ES6 `import/export` modules

## How to Play

1. Open `index.html` in your browser *(requires a local server due to ES modules — see below)*
2. Click **Start** to begin
3. Players take turns clicking empty cells
4. The first player to align 3 symbols wins — the winning cells are highlighted
5. Click **Restart** to play again

## Project Structure

```
tictactoe-js/
├── index.html          # Main HTML entry point
├── style.css           # Full game styling & animations
├── script.js           # Main game controller (event handling, game flow)
├── images/             # Player avatar images
│   ├── m1.png – m4.png
└── module/
    ├── variable.js     # Centralised DOM references & game state
    ├── helper.js       # Helpers: mark cell, swap turns, hover effects, draw check
    └── win.js          # Win combinations & win-check logic
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure & markup |
| CSS3 | Animations & responsive layout |
| JavaScript ES6 Modules | Game logic split into reusable modules |

## Getting Started

ES6 modules require a local server (browsers block `file://` imports):

```bash
git clone https://github.com/Alpsahin60/tictactoe-js.git
cd tictactoe-js

# Option 1 — VS Code Live Server extension (recommended)
# Right-click index.html → Open with Live Server

# Option 2 — Node.js http-server
npx http-server .
# then open http://localhost:8080
```

## Win Combinations

```
[0,1,2]  [3,4,5]  [6,7,8]   ← rows
[0,3,6]  [1,4,7]  [2,5,8]   ← columns
[0,4,8]  [2,4,6]            ← diagonals
```

## Learning Outcomes

- ES6 module system (`import` / `export`)
- Array methods (`some`, `every`, `filter`)
- DOM classList manipulation
- Game state management without a framework

## License

MIT
