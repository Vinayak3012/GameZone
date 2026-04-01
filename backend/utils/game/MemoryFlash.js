const DIFFICULTY = ["easy", "medium", "hard"];
const GRID_MIN = [2, 3, 5];
const GRID_MAX = [3, 4, 6];

const SWIFT_ROW_MIN = [1, 2, 3];
const SWIFT_ROW_MAX = [2, 3, 5];

const SWIFT_COL_MIN = [1, 2, 3];
const SWIFT_COL_MAX = [2, 3, 5];

function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePuzzleMemory(level) {
  let puzzle = { level: DIFFICULTY[level] };
  let size = getRandomBetween(GRID_MIN[level], GRID_MAX[level]);
  let countRow = getRandomBetween(SWIFT_ROW_MIN[level], SWIFT_ROW_MAX[level]);
  let countCol = getRandomBetween(SWIFT_COL_MIN[level], SWIFT_COL_MAX[level]);

  let emptyGrid = Array.from({ length: size }, () => Array(size).fill(0));
  puzzle.mat = Array.from({ length: size }, () => Array(size).fill(0));
  let grid = validGrid(emptyGrid, size);
  randomRowSwift(grid, countRow, size);
  randomColSwift(grid, countCol, size);
  let ans = grid.map((el) => [...el]);
  puzzle.ans = ans;
  console.log(puzzle);
  return puzzle;
};

// function generate a valid grid
function validGrid(grid, n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      grid[i][j] = ((i + j) % n) + 1;
    }
  }
  return grid;
}

//randomize the grid
function randomRowSwift(grid, n, size) {
  for (let i = 0; i < n; i++) {
    let num = Math.floor(Math.random() * size);
    let num2 = Math.floor(Math.random() * size);
    let temp = grid[num];
    grid[num] = grid[num2];
    grid[num2] = temp;
  }
}

function randomColSwift(grid, n, size) {
  for (let i = 0; i < n; i++) {
    let num = Math.floor(Math.random() * size);
    let num2 = Math.floor(Math.random() * size);
    for (let i = 0; i < size; i++) {
      let temp = grid[i][num];
      grid[i][num] = grid[i][num2];
      grid[i][num2] = temp;
    }
  }
}
    
module.exports = {generatePuzzleMemory}; 
