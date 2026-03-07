import { generatePuzzleNumber } from "./game/NumberMatrix.js";
import { generatePatternPuzzle } from "./game/ObjectPatternMatch.js";

const puzzle1 = generatePuzzleNumber(0);
const puzzle2 = generatePatternPuzzle(0);

export const DailyPuzzle = {
  daily_puzzle_id: "geii37sg",
  puzzles: [
    {
      name: "puzzle1",
      puzzle_id: "ph12",
      mat: puzzle1.mat,
      ans: puzzle1.ans,
      level: puzzle1.level,
    },

    {
      name: "puzzle2",
      puzzle_id: "ph23",
      mat: puzzle2.mat,
      ans: puzzle2.ans,
      level: puzzle2.level,
      pattern: puzzle2.pattern,
    },
  ],
};

// console.log(TodayPuzzle);
