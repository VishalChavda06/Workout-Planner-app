import { useState } from 'react';
import { useApp } from '../state/AppProvider';
import { ACTIONS } from '../state/actions';
import ExerciseCard from '../components/ExerciseCard';

const ExercisesPage = () => {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    sets: 3,
    reps: '',
    duration: '',
    restSeconds: 60
  });

  const handleOpenModal = (exercise = null) => {
    if (exercise) {
      setEditingExercise(exercise);
      setFormData({
        name: exercise.name,
        sets: exercise.sets,
        reps: exercise.reps || '',
        duration: exercise.duration || '',
        restSeconds: exercise.restSeconds
      });
    } else {
      setEditingExercise(null);
      setFormData({
        name: '',
        sets: 3,
        reps: '',
        duration: '',
        restSeconds: 60
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingExercise(null);
    setFormData({
      name: '',
      sets: 3,
      reps: '',
      duration: '',
      restSeconds: 60
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const exerciseData = {
      name: formData.name,
      sets: parseInt(formData.sets),
      restSeconds: parseInt(formData.restSeconds),
      ...(formData.reps ? { reps: parseInt(formData.reps) } : { duration: parseInt(formData.duration) })
    };

    if (editingExercise) {
      dispatch({
        type: ACTIONS.UPDATE_EXERCISE,
        payload: { id: editingExercise.id, exercise: exerciseData }
      });
    } else {
      const id = Date.now().toString();
      dispatch({
        type: ACTIONS.ADD_EXERCISE,
        payload: { id, exercise: { id, ...exerciseData } }
      });
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this exercise?')) {
      dispatch({ type: ACTIONS.DELETE_EXERCISE, payload: { id } });
    }
  };

  const exercises = Object.values(state.exercises);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Exercises</h1>
        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Exercise
        </button>
      </div>

      {exercises.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No exercises yet. Create your first exercise!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onEdit={handleOpenModal}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingExercise ? 'Edit Exercise' : 'Add Exercise'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sets
                </label>
                <input
                  type="number"
                  value={formData.sets}
                  onChange={(e) => setFormData({ ...formData, sets: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reps (leave empty if using duration)
                </label>
                <input
                  type="number"
                  value={formData.reps}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      reps: e.target.value,
                      duration: e.target.value ? '' : formData.duration
                    });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration in seconds (leave empty if using reps)
                </label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      duration: e.target.value,
                      reps: e.target.value ? '' : formData.reps
                    });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rest (seconds)
                </label>
                <input
                  type="number"
                  value={formData.restSeconds}
                  onChange={(e) => setFormData({ ...formData, restSeconds: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingExercise ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExercisesPage;

