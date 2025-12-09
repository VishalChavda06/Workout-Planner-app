# Workout Planner App

A comprehensive React-based workout planning and tracking application built with Vite, TailwindCSS, Context API, and useReducer.

## Features

- **Exercise Management**: Full CRUD with sets, reps or duration, and rest seconds
- **Workout Builder**: Create workouts from existing exercises; shows exercise counts
- **Multi-Workout Planner**: 7-column Monday–Sunday grid using date keys (`YYYY-MM-DD`); supports multiple workouts per day with quick add/remove
- **Workout Player**: Start/Pause timers, next/previous navigation, set/rest flow, skip rest, completion summary
- **History Logging**: On completion, logs `{ date, workoutId, completed, duration }`
- **Statistics Dashboard**: Totals, completed count, total/average duration, and recent history list
- **Persistent State**: Global state `{ exercises, workouts, plan, history }` persisted to `localStorage("workoutAppState")`
- **Accessible Actions**: Icon buttons for play/edit/delete on workout cards to reduce confusion

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Context API + useReducer** - State management
- **localStorage** - Data persistence

## Installation

1. Navigate to the project directory:
```bash
cd Workout-Planner
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Sidebar.jsx     # Navigation sidebar
│   ├── ExerciseCard.jsx
│   ├── WorkoutCard.jsx
│   ├── WeekView.jsx    # Weekly planner view
│   ├── DayColumn.jsx   # Individual day in planner
│   └── Timer.jsx       # Workout timer component
├── pages/              # Page components
│   ├── ExercisesPage.jsx
│   ├── WorkoutsPage.jsx
│   ├── PlannerPage.jsx
│   ├── PlayWorkoutPage.jsx
│   └── StatsPage.jsx
├── state/              # State management
│   ├── AppProvider.jsx # Context provider
│   ├── reducer.js      # useReducer logic
│   └── actions.js      # Action constants
├── utils/              # Utility functions
│   ├── storage.js      # localStorage helpers
│   └── date.js         # Date formatting utilities
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## State Management

The app uses a global state structure:
```javascript
{
  exercises: {},    // Exercise objects by ID
  workouts: {},     // Workout objects by ID
  plan: {},         // Date keys (YYYY-MM-DD) mapped to workout IDs or arrays of IDs
  history: []       // Array of workout history entries
}
```

All state is persisted to localStorage under the key `workoutAppState`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage
End-to-end flow:
1) **Create Exercises**  
   - Go to **Exercises** → “+ Add Exercise”.  
   - Enter name, sets, either reps *or* duration (seconds), and rest seconds.  
   - Edit/Delete from the card actions.
2) **Build Workouts**  
   - Go to **Workouts** → “+ Create Workout”.  
   - Name, optional description, then add existing exercises to the list.  
   - Edit/Delete from the card actions; use the green ▶️ to start the player.
3) **Schedule Workouts (Planner)**  
   - Open **Planner** (7-column Mon–Sun).  
   - Use the dropdown on a day to add one or multiple workouts; remove with ✕.  
   - Dates are stored as keys `YYYY-MM-DD` in state.
4) **Play a Workout**  
   - From **Workouts** (or Planner after selecting one), click the green ▶️.  
   - Use Start/Pause for timers, Next for sets/exercises, Skip Rest if needed.  
   - On finish, history logs `{ date, workoutId, completed: true, duration }`.
5) **View Results (Stats)**  
   - Open **Stats** to see totals, completed count, total/avg duration, and recent history entries (date + workout name + duration).  
   - History is kept in state and persisted to `localStorage("workoutAppState")`.

## License

MIT

