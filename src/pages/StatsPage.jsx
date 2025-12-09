import { useApp } from '../state/AppProvider';
import { formatDateDisplay, parseDateKey } from '../utils/date';

const StatsPage = () => {
  const { state } = useApp();
  const history = state.history || [];

  const totalWorkouts = history.length;
  const completedWorkouts = history.filter(h => h.completed).length;
  const totalDuration = history.reduce((sum, h) => sum + (h.duration || 0), 0);
  const avgDuration = totalWorkouts > 0 ? Math.floor(totalDuration / totalWorkouts) : 0;

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m ${secs}s`;
  };

  const recentHistory = [...history].reverse().slice(0, 10);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Statistics</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-gray-800">{totalWorkouts}</div>
          <div className="text-sm text-gray-600 mt-1">Total Workouts</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-green-600">{completedWorkouts}</div>
          <div className="text-sm text-gray-600 mt-1">Completed</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-blue-600">{formatDuration(totalDuration)}</div>
          <div className="text-sm text-gray-600 mt-1">Total Time</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-2xl font-bold text-purple-600">{formatDuration(avgDuration)}</div>
          <div className="text-sm text-gray-600 mt-1">Avg Duration</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Workout History</h2>
        {recentHistory.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No workout history yet.</p>
        ) : (
          <div className="space-y-3">
            {recentHistory.map((entry, index) => {
              if (!entry || !entry.date) return null;
              const workout = state.workouts?.[entry.workoutId];
              let dateInfo;
              try {
                dateInfo = formatDateDisplay(parseDateKey(entry.date));
              } catch (e) {
                dateInfo = { full: entry.date || 'Unknown date' };
              }
              return (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <div className="font-medium text-gray-800">
                      {workout ? workout.name : 'Unknown Workout'}
                    </div>
                    <div className="text-sm text-gray-600">{dateInfo.full}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-medium ${entry.completed ? 'text-green-600' : 'text-gray-400'}`}>
                      {entry.completed ? '✓ Completed' : 'Incomplete'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDuration(entry.duration || 0)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsPage;

