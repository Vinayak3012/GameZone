const DIFFICULTY = ["easy", "medium", "hard"];
const SIZE_MIN = [3, 7, 12];
const SIZE_MAX = [6, 11, 16];

function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateCardPuzzle(level) {
  let puzzle = { level: DIFFICULTY[level] };
  let grid = [];
  let size = getRandomBetween(SIZE_MIN[level], SIZE_MAX[level]);
  basicPattern(grid, size);
  puzzle.pattern = grid.map((el) => el);
  repeatSize(grid, size);
  mixGrid(grid);
  puzzle.mat = grid;
  puzzle.ans = grid;
  return puzzle;
}

function basicPattern(grid, size) {
  for (let i = 0; i < size; i++) {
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

module.exports = { generateCardPuzzle };
