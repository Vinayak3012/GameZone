# GameZone

GameZone is a browser-based collection of quick logic, memory, and pattern games. Players can work through the daily challenge, play individual games at a selected difficulty, compare leaderboard results, and review profile activity.

## Features

- **Daily challenge** — five puzzle rounds, per-puzzle timers, a single daily attempt, and score submission.
- **Game library** — Number Matrix, Pattern Match, Memory Flash, Flip Cards, and Unique Number, each with Easy, Medium, and Hard difficulties.
- **Player accounts** — email/password registration and sign-in, email verification, and Google sign-in.
- **Leaderboards** — daily scores, total points, and average solve time.
- **Player profiles** — activity history, streaks, puzzle statistics, and a daily activity heatmap.
- **Responsive interface** — desktop and mobile layouts with the GameZone navy, purple, and cyan visual theme.

## Technology

- React 19 and Vite
- React Router
- Tailwind CSS 4
- Lucide React icons
- Firebase Authentication
- Axios for API requests

The Express API and its supporting services are maintained separately in [`backend/`](./backend/).

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Frontend commands

Run these commands from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `frontend/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project layout

```text
backend/                 Express API and backend services
frontend/
  public/                Public assets, including the GameZone logo
  src/
    Pages/               Home, game library, leaderboard, profile, and auth pages
    components/          Navigation, challenge, game, and modal UI
    config/              Firebase and IndexedDB client configuration
    utils/game/          Individual puzzle generation utilities
```

The frontend keeps its existing routes and API-driven data flows. Puzzle generation, timers, attempts, scoring, and account behavior remain in their existing components and services.
