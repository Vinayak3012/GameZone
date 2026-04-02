import CryptoJS from "crypto-js";
const DIFFICULTY = ["easy", "medium", "hard"];
const GRID_MIN = [3, 6, 8];
const GRID_MAX = [5, 8, 10];

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateGuessNumber(level) {
  let puzzle = { level: DIFFICULTY[level] };
  let size = getRandomBetween(GRID_MIN[level], GRID_MAX[level]);
  let grid = [];
  basicPattern(grid, size);
  repeatSize(grid, size);
  mixGrid(grid);
  let ans = removeElement(grid);
  puzzle.mat = grid;
  puzzle.ans = hashAnswer(ans);
  return puzzle;
}

function basicPattern(grid, size) {
  for (let i = 1; i <= size; i++) {
    grid.push(i);
  }
}

function repeatSize(grid, size) {
  for (let i = 0; i < size; i++) {
    grid.push(grid[i]);
  }
}

function mixGrid(grid) {
  for (let i = 0; i < grid.length; i++) {
    let random = getRandomNumber(grid.length);
    let temp = grid[i];
    grid[i] = grid[random];
    grid[random] = temp;
  }
}

function removeElement(grid) {
  let temp = grid[grid.length - 1];
  grid.pop();
  return temp;
}
