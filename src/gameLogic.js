export const GRID_SIZE = 16;

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const OPPOSITE = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};

function cellKey(cell) {
  return `${cell.x},${cell.y}`;
}

function getFreeCells(snake, gridSize) {
  const occupied = new Set(snake.map(cellKey));
  const free = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        free.push({ x, y });
      }
    }
  }

  return free;
}

export function spawnFood(snake, gridSize = GRID_SIZE, rng = Math.random) {
  const free = getFreeCells(snake, gridSize);
  if (free.length === 0) {
    return null;
  }

  const index = Math.floor(rng() * free.length);
  return free[Math.min(index, free.length - 1)];
}

export function createInitialState(options = {}) {
  const gridSize = options.gridSize || GRID_SIZE;
  const center = Math.floor(gridSize / 2);
  const snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center }
  ];
  const food = spawnFood(snake, gridSize, options.rng);

  return {
    gridSize,
    snake,
    direction: "right",
    nextDirection: "right",
    food,
    score: 0,
    status: "running"
  };
}

export function setDirection(state, direction) {
  if (!DIRECTIONS[direction]) {
    return state;
  }

  const baseDirection = state.nextDirection || state.direction;
  if (OPPOSITE[baseDirection] === direction) {
    return state;
  }

  return {
    ...state,
    nextDirection: direction
  };
}

function isOutOfBounds(cell, gridSize) {
  return cell.x < 0 || cell.y < 0 || cell.x >= gridSize || cell.y >= gridSize;
}

function hitsSnake(cell, snake) {
  return snake.some(part => part.x === cell.x && part.y === cell.y);
}

export function stepGame(state, options = {}) {
  if (state.status !== "running") {
    return state;
  }

  const direction = state.nextDirection || state.direction;
  const move = DIRECTIONS[direction];
  const head = state.snake[0];
  const nextHead = { x: head.x + move.x, y: head.y + move.y };

  if (isOutOfBounds(nextHead, state.gridSize) || hitsSnake(nextHead, state.snake)) {
    return {
      ...state,
      direction,
      nextDirection: direction,
      status: "gameover"
    };
  }

  const ateFood = !!state.food && nextHead.x === state.food.x && nextHead.y === state.food.y;
  const nextSnake = [nextHead, ...state.snake];
  if (!ateFood) {
    nextSnake.pop();
  }

  const nextFood = ateFood ? spawnFood(nextSnake, state.gridSize, options.rng) : state.food;
  const filledBoard = ateFood && nextFood === null;

  return {
    ...state,
    snake: nextSnake,
    direction,
    nextDirection: direction,
    food: nextFood,
    score: ateFood ? state.score + 1 : state.score,
    status: filledBoard ? "gameover" : "running"
  };
}

export function restartGame(state, options = {}) {
  return createInitialState({
    gridSize: state.gridSize,
    rng: options.rng
  });
}
