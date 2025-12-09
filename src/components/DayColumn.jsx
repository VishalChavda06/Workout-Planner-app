const DayColumn = ({ date, dateKey, dateInfo, isToday, workoutId, workouts, onPlanAdd, onPlanRemove }) => {
  const plannedIds = Array.isArray(workoutId)
    ? workoutId
    : workoutId
      ? [workoutId]
      : [];

  const handleAdd = (e) => {
    const selectedWorkoutId = e.target.value;
    if (!selectedWorkoutId) return;
    onPlanAdd(dateKey, selectedWorkoutId);
    e.target.value = '';
  };

  return (
    <div
      className={`border rounded-lg p-3 min-h-[200px] ${
        isToday ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
      }`}
    >
      <div className="text-center mb-3">
        <div className={`text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-600'}`}>
          {dateInfo.dayName}
        </div>
        <div className={`text-lg font-bold ${isToday ? 'text-blue-600' : 'text-gray-800'}`}>
          {dateInfo.day}
        </div>
      </div>
      <select
        defaultValue=""
        onChange={handleAdd}
        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">No workout</option>
        {Object.values(workouts).map((workout) => (
          <option key={workout.id} value={workout.id}>
            {workout.name}
          </option>
        ))}
      </select>
      {plannedIds.length > 0 && (
        <div className="mt-3 space-y-2 text-xs">
          {plannedIds.map((id) => {
            const workout = workouts[id];
            if (!workout) return null;
            return (
              <div key={id} className="flex items-start justify-between bg-gray-100 rounded p-2">
                <div>
                  <div className="font-medium text-gray-800">{workout.name}</div>
                  <div className="text-gray-600 mt-1">
                    {workout.exercises?.length || 0} exercises
                  </div>
                </div>
                <button
                  onClick={() => onPlanRemove(dateKey, id)}
                  className="text-red-600 hover:text-red-800 ml-2"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DayColumn;

