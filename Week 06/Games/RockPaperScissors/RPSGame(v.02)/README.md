# Rock Paper Scissors

An interactive Rock Paper Scissors game against the CPU — built with vanilla HTML, CSS and JavaScript.

## Features

- Play against an AI opponent with randomised moves
- Real-time score tracking (Player vs CPU)
- Animated move display with icons for Rock, Paper and Scissors
- Instant win/lose/draw feedback after each round
- Clean, responsive UI

## How to Play

1. Open `rps.html` in your browser
2. Click **Rock**, **Paper** or **Scissors** to make your move
3. The CPU picks a random move
4. The winner of the round is displayed — first to a set score wins
5. Click **Restart** to play again

## Project Structure

```
rock-paper-scissors/
├── rps.html        # Main HTML entry point
├── rps.css         # Styling & layout
├── rps.js          # Game logic & DOM updates
└── assets/
    └── icons/
        ├── rock.png
        ├── paper.png
        └── scissors.png
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure & markup |
| CSS3 | Styling & responsive layout |
| JavaScript (ES6) | Game logic & DOM manipulation |

## Getting Started

```bash
git clone https://github.com/Alpsahin60/rock-paper-scissors.git
cd rock-paper-scissors
open rps.html    # macOS
start rps.html   # Windows
```

## Learning Outcomes

- Randomisation with `Math.random()`
- Conditional logic for win/draw/lose states
- DOM events and dynamic content updates
- CSS layout and icon-based UI design

## License

MIT
