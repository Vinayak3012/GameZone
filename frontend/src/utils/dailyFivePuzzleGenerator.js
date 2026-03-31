import { generatePuzzleNumber } from "./game/NumberMatrix.js";
import { generatePatternPuzzle } from "./game/ObjectPatternMatch.js";
import { generatePuzzleMemory } from "./game/MemoryFlash.js";
import { generateCardPuzzle } from "./game/FlipCards.js";
import { generateGuessNumber } from "./game/guessSingleNumber.js";

const puzzle1 = generatePuzzleNumber(0);
const puzzle2 = generatePatternPuzzle(0);
const puzzle3 = generatePuzzleMemory(0);
const puzzle4 = generateCardPuzzle(0);
const puzzle5 = generateGuessNumber(0);

export const DailyPuzzle = {
  daily_puzzle_id: "geii37sg",
  puzzles: [
    {
      name: "puzzle1",
      puzzle_id: "ph12244",
      mat: puzzle1.mat,
      ans: puzzle1.ans,
      level: puzzle1.level,
    },
    {
      name: "puzzle4",
      puzzle_id: "ph3782",
      mat: puzzle4.mat,
      ans: puzzle4.ans,
      level: puzzle4.level,
    },
    {
      name: "puzzle2",
      puzzle_id: "ph2322",
      mat: puzzle2.mat,
      ans: puzzle2.ans,
      level: puzzle2.level,
      pattern: puzzle2.pattern,
    },
    {
      name: "puzzle3",
      puzzle_id: "ph2822",
      mat: puzzle3.mat,
      ans: puzzle3.ans,
      level: puzzle3.level,
    },

    {
      name: "puzzle5",
      puzzle_id: "ph7999",
      mat: puzzle5.mat,
      ans: puzzle5.ans,
      level: puzzle5.level,
    },
  ],
};

// console.log(TodayPuzzle);
