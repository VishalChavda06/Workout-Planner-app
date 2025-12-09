const ExerciseCard = ({ exercise, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{exercise.name}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(exercise)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(exercise.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="space-y-1 text-sm text-gray-600">
        <p>
          <span className="font-medium">Sets:</span> {exercise.sets}
        </p>
        {exercise.reps ? (
          <p>
            <span className="font-medium">Reps:</span> {exercise.reps}
          </p>
        ) : (
          <p>
            <span className="font-medium">Duration:</span> {exercise.duration}s
          </p>
        )}
        <p>
          <span className="font-medium">Rest:</span> {exercise.restSeconds}s
        </p>
      </div>
    </div>
  );
};

export default ExerciseCard;

