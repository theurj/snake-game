import { createInitialState, restartGame, setDirection, stepGame } from "./gameLogic.js";

const TICK_MS = 140;
let state = createInitialState();
let paused = false;

const gridEl = document.getElementById("grid");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const dirButtons = document.querySelectorAll("[data-dir]");

function render() {
  gridEl.style.setProperty("--grid-size", String(state.gridSize));
  scoreEl.textContent = String(state.score);

  if (state.status === "gameover") {
    statusEl.textContent = "Game Over - press Restart or R";
  } else if (paused) {
    statusEl.textContent = "Paused";
  } else {
    statusEl.textContent = "Running";
  }

  const snakeMap = new Map(
    state.snake.map((part, index) => [`${part.x},${part.y}`, index === 0 ? "head" : "snake"])
  );
  const foodKey = state.food ? `${state.food.x},${state.food.y}` : "";
  const fragment = document.createDocumentFragment();

  for (let y = 0; y < state.gridSize; y += 1) {
    for (let x = 0; x < state.gridSize; x += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";

      const key = `${x},${y}`;
      if (snakeMap.has(key)) {
        cell.classList.add(snakeMap.get(key));
      } else if (foodKey === key) {
        cell.classList.add("food");
      }

      fragment.appendChild(cell);
    }
  }

  gridEl.replaceChildren(fragment);
}

function togglePause() {
  if (state.status === "gameover") {
    return;
  }
  paused = !paused;
  pauseBtn.textContent = paused ? "Resume" : "Pause";
  render();
}

function doRestart() {
  state = restartGame(state);
  paused = false;
  pauseBtn.textContent = "Pause";
  render();
}

function onDirection(direction) {
  state = setDirection(state, direction);
}

const keyToDirection = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right"
};

document.addEventListener("keydown", event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  const direction = keyToDirection[key];

  if (direction) {
    event.preventDefault();
    onDirection(direction);
    return;
  }

  if (key === " " || key === "Spacebar") {
    event.preventDefault();
    togglePause();
    return;
  }

  if (key === "r") {
    doRestart();
  }
});

dirButtons.forEach(button => {
  button.addEventListener("click", () => {
    const direction = button.getAttribute("data-dir");
    if (direction) {
      onDirection(direction);
    }
  });
});

pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", doRestart);

setInterval(() => {
  if (!paused && state.status === "running") {
    state = stepGame(state);
    render();
  }
}, TICK_MS);

render();
