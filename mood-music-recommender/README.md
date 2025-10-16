# Mood Music Recommender

A simple client-side web app that recommends music based on mood. This repository contains three files:

- `index.html` — the main HTML page
- `script.js` — JavaScript to handle UI interactions and recommendation logic
- `style.css` — styling for the UI

## Features

- Choose or detect a mood and get recommended tracks (local demo).
- Lightweight, no server required — works in any modern browser.

## How to run locally

1. Open the project folder in your file explorer.
2. Open `index.html` in your browser (double-click or right-click → Open with → your browser).

Alternatively, to serve via a minimal local server (recommended for some browser features):

- Using Python 3 (if installed):

```powershell
# from the project root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

- Using Node.js (if installed):

```powershell
# from the project root
npx http-server -p 8000
# then open http://localhost:8000 in your browser
```

## Project structure

Keep these three files together in the project root for the demo:

```
index.html
script.js
style.css
```

## Development notes

- `script.js` contains the recommendation logic and is intentionally simple so you can extend it with APIs (Spotify, Last.fm) or a backend.
- If you add dependencies, include a `package.json` and update the README with install/run steps.

## License

This project is provided as-is. Add a license file if you plan to publish.
