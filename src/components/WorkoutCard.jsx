import { useApp } from '../state/AppProvider';

const WorkoutCard = ({ workout, onEdit, onDelete, onPlay }) => {
  const { state } = useApp();
  const exerciseCount = workout.exercises?.length || 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{workout.name}</h3>
        <div className="flex space-x-2">
          {onPlay && (
            <button
              onClick={() => onPlay(workout.id)}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700 transition-colors"
              aria-label="Start workout"
              title="Start workout"
            >
              ▶️
            </button>
          )}
          <button
            onClick={() => onEdit(workout)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition-colors"
            aria-label="Edit workout"
            title="Edit workout"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(workout.id)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 transition-colors"
            aria-label="Delete workout"
            title="Delete workout"
          >
            🗑️
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-2">{workout.description || 'No description'}</p>
      <p className="text-sm text-gray-500">
        {exerciseCount} {exerciseCount === 1 ? 'exercise' : 'exercises'}
      </p>
    </div>
  );
};

export default WorkoutCard;

