# Snake Game

Classic Snake game implemented with vanilla JavaScript.

## Features

- Grid-based movement
- Snake growth after eating food
- Random food spawn on free cells
- Score tracking
- Game-over on wall/self collision
- Pause/resume and restart
- Keyboard + on-screen controls

## Run Locally

```bash
npm install
npm start
```

Open: [http://localhost:3000](http://localhost:3000)

## Tests

```bash
npm test
```

Core logic tests cover:

- movement
- growth
- wall collision
- self collision
- food placement
- direction constraints (no instant reverse)

## Controls

- Move: `Arrow Keys` or `W A S D`
- Pause/Resume: `Space` or on-screen `Pause/Resume` button
- Restart: `R` or on-screen `Restart` button

## Project Structure

```text
src/
  index.html
  style.css
  game.js
  gameLogic.js
tests/
  gameLogic.tests.js
server.js
```
