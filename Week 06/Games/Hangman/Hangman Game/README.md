# Hangman Game

A classic word-guessing game built with vanilla HTML, CSS and JavaScript — no frameworks, no dependencies.

![Game Preview](img/Start.jpg)

## Features

- Random word selection from a built-in word list
- SVG-based hangman drawing that updates with each wrong guess (7 stages)
- Letter buttons that disable after being clicked
- Win / lose detection with visual feedback
- Fully responsive layout

## How to Play

1. Open `01-Hagman.html` in your browser
2. A secret word is chosen at random
3. Click letter buttons to guess — each wrong guess adds a body part to the hangman
4. Guess the full word before the hangman is complete to win
5. You have **6 wrong guesses** before the game ends

## Project Structure

```
hangman-game/
├── 01-Hagman.html   # Main HTML entry point
├── logic.js         # Core game logic (word selection, win/lose checks)
├── magic.js         # DOM manipulation & UI updates
├── logic.css        # Game layout styles
├── magic.css        # Visual styling & animations
└── img/
    ├── hangman-0.svg – hangman-6.svg   # Progressive hangman stages
    ├── Start.jpg                        # Start screen image
    └── Sinkflug.jpg                     # Game over image
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure & markup |
| CSS3 | Styling & animations |
| JavaScript (ES6) | Game logic & DOM manipulation |

## Getting Started

No build step required — just open the HTML file:

```bash
# Clone the repo
git clone https://github.com/Alpsahin60/hangman-game.git
cd hangman-game

# Open in browser
open 01-Hagman.html   # macOS
start 01-Hagman.html  # Windows
```

## Learning Outcomes

- DOM manipulation and event handling
- Array methods and random selection
- Conditional logic and state management
- CSS transitions and visual feedback

## License

MIT
