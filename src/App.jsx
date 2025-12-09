import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './state/AppProvider';
import Sidebar from './components/Sidebar';
import ExercisesPage from './pages/ExercisesPage';
import WorkoutsPage from './pages/WorkoutsPage';
import PlannerPage from './pages/PlannerPage';
import PlayWorkoutPage from './pages/PlayWorkoutPage';
import StatsPage from './pages/StatsPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-100">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<ExercisesPage />} />
              <Route path="/workouts" element={<WorkoutsPage />} />
              <Route path="/planner" element={<PlannerPage />} />
              <Route path="/play/:workoutId" element={<PlayWorkoutPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;

