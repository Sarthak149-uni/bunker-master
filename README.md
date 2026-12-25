# Bunker Master — Browser Edition

An original endless runner built with vanilla HTML, CSS and Canvas JavaScript. It runs in modern desktop and mobile browsers and needs no paid service, package installation or build step.

## Play
Live site: **https://bunker-master.onrender.com**

## Controls
- Left/right: arrow keys or A/D
- Jump: Up, W or Space
- Slide: Down or S
- Pause: P or Escape
- Mobile: swipe or use the on-screen buttons

## Features
- Three-lane endless-runner loop with collision, jumping, sliding and increasing speed
- Neon rail city and lost jungle temple worlds
- Moving rail trains, rolling boulders, and jumpable jungle spike traps
- Coins and shield, magnet and 2x-score power-ups
- Three runners with coin unlocks
- Three one-run missions and one-time rewards
- Daily login reward with a consecutive-day streak bonus (stored locally)
- Power-up shop with three permanent upgrade levels for longer boost durations
- Local save for bank coins, best score, chosen world, runner and settings
- Procedural browser sound effects
- More detailed stylized runner outfits, train carriages, boulders, temple pillars, and rail-side scenery
- Responsive UI and touch controls

## Development
This is a static browser game. No backend is required for the current features; the game saves progress locally in each browser using localStorage. Scores and unlocked progress do not sync across devices.

Run locally by opening `index.html`, or use `python -m http.server 8000` and visit `http://localhost:8000`.

Run the JavaScript syntax check with `node --check game.js`.

## Deployment
The Render static site is connected to this repository's `main` branch and auto-deploys on commits. It publishes the repository root, so no build step is needed.

Render service: https://dashboard.render.com/static/srv-dcna6dlckfvc73d9nfs0

## Project scope
This is a playable 2.5D Canvas game, not a full 3D game. Save data is local to each browser and is not synchronized. There is no account system, analytics, advertising, or backend service at this stage.
