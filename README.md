# Hue Knew? · Color Guesser

A mobile-first game: you're shown a color and have to guess its hex code.

- **Classic**: the color stays on screen while you guess.
- **Memory (×1.5 points)**: study the color, tap "I'm ready", then guess without seeing it again.

Guess with the red, green and blue sliders, or type the hex code into the boxes under them. Each round scores up to 999 points: up to 333 per channel, based on how close that channel was.

## Running it

No build step. It's plain HTML, CSS and JavaScript modules; Alpine.js and alpine-screens load from a CDN.

Serve the folder with any static server (ES modules don't load from `file://`):

```bash
python3 -m http.server
```

Then open http://localhost:8000.

## Hosting on GitHub Pages

Push the repo to GitHub, then go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`.

## Files

- `index.html`: all four screens (title, game, result, end).
- `main.js`: game state and flow (Alpine component).
- `color.js`: color helpers and scoring.
- `color.test.js`: scoring tests. Run `node --test`.
- `style.css`: styles.
- `assets/`: logo and background music.

