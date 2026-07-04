
# Tic Tac Toe

A modern, interactive Tic Tac Toe game built with plain HTML, CSS, and JavaScript.

## Features

- Two-player gameplay (X and O take turns)
- Smooth animations (fade-in, pop-in marks, glowing win highlight)
- Score tracking for X, O, and draws
- "New Round" and "Reset Scores" controls
- Clean, modern UI with a gradient background and glassmorphism card

## Files

```
├── index.html   # Page structure
├── style.css    # Styling and animations
└── script.js    # Game logic
```

## How to Run

1. Download/clone all three files into the same folder.
2. Open `index.html` in your browser (or use the "Live Server" extension in VS Code).
3. Play! Click any empty cell to place your mark.

## How to Play

- Player X always goes first.
- Players alternate turns clicking empty cells.
- First to align three marks horizontally, vertically, or diagonally wins.
- If all 9 cells fill with no winner, it's a draw.
- Use **New Round** to reset the board and keep scores.
- Use **Reset Scores** to clear the scoreboard and start fresh.

## Customization

- Colors and gradients can be changed via the CSS variables at the top of `style.css` (`--bg1`, `--bg2`, `--x-color`, `--o-color`).
- Board size can be adjusted by changing the `grid-template-columns`/`rows` values in `.board`.

## License

Free to use and modify for personal or educational purposes.
