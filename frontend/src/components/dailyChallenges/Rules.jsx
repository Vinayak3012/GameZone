import React from "react";

export default function Rules({ onStartPuzzle }) {
  return (
    <div className="flex h-screen bg-gray-900 text-gray-200 p-6">
      <div className="max-w-4xl mx-auto bg-gray-800 rounded-2xl shadow-lg p-8 h-full overflow-auto no-scrollbar">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          Daily Challenge Rules
        </h1>

        {/* General Rules */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-indigo-400">
            📌 General Rules
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>
              User must complete <b>5 puzzles</b> to finish the Daily Challenge.
            </li>
            <li>
              Each puzzle has an independent <b>stopwatch timer</b>.
            </li>
            <li>
              Only <b>one attempt per user per day</b> is allowed.
            </li>
            <li>
              If user clicks <b>"Give Up"</b>, that puzzle is marked as failed.
            </li>
            <li>
              If user leaves the website during the challenge, the attempt is
              considered completed and cannot be retried.
            </li>
            <li>Each solved puzzle is counted individually.</li>
          </ul>
        </section>

        {/* Puzzle Types */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-indigo-400">
            🎮 Puzzle Types
          </h2>

          <div className="space-y-4 text-gray-300">
            <div>
              <h3 className="font-semibold text-white">1. Number Matrix</h3>
              <p>
                Solve the number grid without repeating values in rows and
                columns.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">2. Pattern Matching</h3>
              <p>
                Identify the correct visual or logical pattern from given
                options.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">3. Sequence Solver</h3>
              <p>Find the next value in a mathematical or logical sequence.</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">4. Deduction Grid</h3>
              <p>Use logical clues to correctly fill the grid.</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">5. Binary Logic</h3>
              <p>Solve logic gate or truth-table based puzzles.</p>
            </div>
          </div>
        </section>

        {/* Leaderboards */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-indigo-400">
            🏆 Leaderboards
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>
              Each puzzle has its <b>separate leaderboard</b> based on fastest
              solve time.
            </li>
            <li>
              If user solves all 5 puzzles in a single attempt, they qualify for
              the <b>Daily Challenge Leaderboard</b>.
            </li>
            <li>
              Ranking is based on <b>total combined time</b> of all puzzles.
            </li>
            <li>Only successful completions are ranked.</li>
          </ul>
        </section>

        {/* Important Notes */}
        <section>
          <h2 className="text-xl font-semibold mb-3 text-red-400">
            ⚠ Important
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>There is no retry once the challenge starts.</li>
            <li>Leaving the website automatically ends your attempt.</li>
            <li>Make sure you have stable internet before starting.</li>
          </ul>
        </section>

        <div className="mt-8 text-center">
          <button
            onClick={onStartPuzzle}
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-lg font-semibold transition"
          >
            Start Challenge
          </button>
        </div>
      </div>
    </div>
  );
}
