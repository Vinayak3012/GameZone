const { generatePuzzleNumber } = require("./game/NumberMatrix");
const { generatePatternPuzzle } = require("./game/ObjectPatternMatch");
const { generatePuzzleMemory } = require("./game/MemoryFlash");
const { generateCardPuzzle } = require("./game/FlipCards");
const { generateGuessNumber } = require("./game/GuessSingleNumber");

const crypto = require("crypto");

function hashAnswer(answer) {
  return crypto.createHash("sha256").update(answer.toString()).digest("hex");
}

function getRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

function getDailyPuzzle() {
  const puzzle1 = generatePuzzleNumber(getRandomNumber(2));
  const puzzle2 = generatePatternPuzzle(getRandomNumber(2));
  const puzzle3 = generatePuzzleMemory(getRandomNumber(2));
  const puzzle4 = generateCardPuzzle(getRandomNumber(2));
  const puzzle5 = generateGuessNumber(getRandomNumber(2));

  const DailyPuzzle = {
    puzzles: [
      {
        name: "puzzle1",
        puzzle_id: "PZ1212",
        mat: puzzle1.mat,
        ans: hashAnswer(puzzle1.ans),
        level: puzzle1.level,
      },
      {
        name: "puzzle4",
        puzzle_id: "PZ1414",
        mat: puzzle4.mat,
        ans: puzzle4.ans,
        level: puzzle4.level,
      },
      {
        name: "puzzle2",
        puzzle_id: "PZ2424",
        mat: puzzle2.mat,
        ans: hashAnswer(puzzle2.ans),
        level: puzzle2.level,
        pattern: puzzle2.pattern,
      },
      {
        name: "puzzle3",
        puzzle_id: "PZ3838",
        mat: puzzle3.mat,
        ans: puzzle3.ans,
        level: puzzle3.level,
      },

      {
        name: "puzzle5",
        puzzle_id: "PZ5656",
        mat: puzzle5.mat,
        ans: hashAnswer(puzzle5.ans),
        level: puzzle5.level,
      },
    ],
  };

  
  return DailyPuzzle;
}

module.exports = { getDailyPuzzle };


