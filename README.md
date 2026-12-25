# Bunker Master — Browser Edition

Original endless runner built with vanilla HTML, CSS and Canvas JavaScript. It runs in modern desktop and mobile browsers and requires no paid service, package installation, or build step.

## Play locally
Open `index.html` in a modern browser. For reliable local-storage behavior, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Controls
- Left/right: arrow keys or A/D
- Jump: Up, W or Space
- Slide: Down or S
- Pause: P or Escape
- Mobile: swipe or use the on-screen buttons

## Features
- Three-lane endless-runner loop with collision, jumping, sliding and increasing speed
- Neon rail city and lost jungle temple worlds
- Coins and shield, magnet and 2x-score power-ups
- Three runners with coin unlocks
- Three one-run missions and one-time rewards
- Local save for bank coins, best score, chosen world, runner and settings
- Procedural browser sound effects
- Responsive UI and touch controls

## Deploy on GitHub Pages
The workflow at `.github/workflows/pages.yml` deploys the repository root to GitHub Pages on pushes to `main`.

1. In GitHub, open **Settings → Pages**.
2. Choose **GitHub Actions** as the Build and deployment source.
3. Push to `main`; the workflow will publish the site.
4. The public URL will appear in the Pages settings and deployment summary.

## Test
Run `node --check game.js` for a JavaScript syntax check. The GitHub Actions workflow also runs a syntax check on pushes and pull requests.

## Project scope
This is a playable 2.5D Canvas game, not a full 3D game. Save data is local to each browser and is not synchronized. No account, analytics, ads or backend are included.
