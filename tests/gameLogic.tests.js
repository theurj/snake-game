import test from "node:test";
import assert from "node:assert/strict";
import {
  createInitialState,
  setDirection,
  spawnFood,
  stepGame
} from "../src/gameLogic.js";

test("snake moves one cell in current direction", () => {
  const start = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: "right",
    nextDirection: "right",
    food: { x: 7, y: 7 },
    score: 0,
    status: "running"
  };

  const next = stepGame(start);
  assert.deepEqual(next.snake, [
    { x: 4, y: 3 },
    { x: 3, y: 3 },
    { x: 2, y: 3 }
  ]);
  assert.equal(next.status, "running");
});

test("snake grows and score increments when food is eaten", () => {
  const start = {
    gridSize: 6,
    snake: [
      { x: 2, y: 2 },
      { x: 1, y: 2 }
    ],
    direction: "right",
    nextDirection: "right",
    food: { x: 3, y: 2 },
    score: 0,
    status: "running"
  };

  const next = stepGame(start, { rng: () => 0 });
  assert.equal(next.score, 1);
  assert.equal(next.snake.length, 3);
  assert.notEqual(next.food, null);
  assert.equal(next.food.x, 0);
  assert.equal(next.food.y, 0);
});

test("game ends on wall collision", () => {
  const start = {
    gridSize: 5,
    snake: [
      { x: 4, y: 2 },
      { x: 3, y: 2 }
    ],
    direction: "right",
    nextDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const next = stepGame(start);
  assert.equal(next.status, "gameover");
});

test("game ends on self collision", () => {
  const start = {
    gridSize: 6,
    snake: [
      { x: 3, y: 3 },
      { x: 3, y: 4 },
      { x: 2, y: 4 },
      { x: 2, y: 3 }
    ],
    direction: "up",
    nextDirection: "left",
    food: { x: 5, y: 5 },
    score: 0,
    status: "running"
  };

  const next = stepGame(start);
  assert.equal(next.status, "gameover");
});

test("food spawns only on free cells", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 }
  ];
  const food = spawnFood(snake, 3, () => 0);
  assert.deepEqual(food, { x: 0, y: 1 });
});

test("cannot reverse direction in one step", () => {
  const state = createInitialState({ gridSize: 10, rng: () => 0 });
  const afterInvalidTurn = setDirection(state, "left");
  assert.equal(afterInvalidTurn.nextDirection, "right");
});
