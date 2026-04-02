import CryptoJS from "crypto-js";
//PATTERS
const directionPattern = ["left", "right", "top", "bottom"];
const shapePattern = ["orange", "red", "blue", "green", "yellow"];
const animalPattern = ["dog", "cat", "rat", "cow"];
const flowerPattern = ["rose", "sunflower", "mogra", "lotus"];
const PATTERNS = [directionPattern, shapePattern, animalPattern, flowerPattern];
//CONSTRAINTS
const DIFFICULTY = ["easy", "medium", "hard"];
const BASIC_PATTERN_MIN = [2, 4, 8];
const BASIC_PATTERN_MAX = [3, 6, 10];
const REPEAT_MIN = [2, 3, 3];
const REPEAT_MAX = [3, 4, 4];
const BLANK_MIN = [3, 12, 30];
const BLANK_MAX = [4, 20, 40];

function hashAnswer(answer) {
  return CryptoJS.SHA256(answer.toString()).toString();
}

function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

function getRandomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export function generatePatternPuzzle(level) {
  let puzzle = { level: DIFFICULTY[level] };
  let pattern = [];
  let num = getRandomNumber(PATTERNS.length);
  puzzle.pattern = PATTERNS[num];
  let basic_no = getRandomBetween(
    BASIC_PATTERN_MIN[level],
    BASIC_PATTERN_MAX[level],
  );
  let repeat_no = getRandomBetween(REPEAT_MIN[level], REPEAT_MAX[level]);
  let blank_no = getRandomBetween(BLANK_MIN[level], BLANK_MAX[level]);

  basicPattern(pattern, PATTERNS[num], basic_no);
  repeatForm(pattern, repeat_no);
  puzzle.ans = hashAnswer([...pattern]);
  addBlank(pattern, blank_no);
  puzzle.mat = pattern;
  // console.log(puzzle);
  return puzzle;
}

function basicPattern(pattern, TypePattern, count) {
  for (let i = 0; i < count; i++) {
    let num = getRandomNumber(TypePattern.length);
    pattern.push(TypePattern[num]);
  }
}

function repeatForm(pattern, times) {
  while (times > 0) {
    let copy = [...pattern];
    pattern.push(...copy);
    times--;
  }
}

function addBlank(pattern, count) {
  for (let i = 0; i < count; i++) {
    let num = getRandomNumber(pattern.length);
    pattern[num] = "-";
  }
}
