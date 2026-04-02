import CryptoJS from "crypto-js";
const DIFFICULTY = ["easy", "medium", "hard"];
const GRID_MIN = [2, 5, 10];
const GRID_MAX = [4, 9, 15];
const SWIFT_ROW_MIN = [1, 2, 4];
const SWIFT_ROW_MAX = [2, 5, 10];
const SWIFT_COL_MIN = [1, 2, 4];
const SWIFT_COL_MAX = [2, 5, 10];
const MESS_MIN = [2, 8, 25];
const MESS_MAX = [4, 18, 60];

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generatePuzzleNumber(level) {
  let puzzle = { level: DIFFICULTY[level] };
  let size = getRandomBetween(GRID_MIN[level], GRID_MAX[level]);
  let countRow = getRandomBetween(SWIFT_ROW_MIN[level], SWIFT_ROW_MAX[level]);
  let countCol = getRandomBetween(SWIFT_COL_MIN[level], SWIFT_COL_MAX[level]);
  let mess = getRandomBetween(MESS_MIN[level], MESS_MAX[level]);

  let emptyGrid = Array.from({ length: size }, () => Array(size).fill(0));
  let grid = validGrid(emptyGrid, size);
  randomRowSwift(grid, countRow, size);
  randomColSwift(grid, countCol, size);
  let ans = grid.map((el) => [...el]);
  puzzle.ans = hashAnswer(ans);
  makePuzzle(grid, mess, size);
  puzzle.mat = grid;
  // console.log(puzzle);
  return puzzle;
}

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

//add black in puzzle
function makePuzzle(grid, n, size) {
  for (let i = 0; i < n; i++) {
    let row = Math.floor(Math.random() * size);
    let col = Math.floor(Math.random() * size);
    grid[row][col] = 0;
  }
}
