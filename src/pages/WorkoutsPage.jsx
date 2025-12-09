import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../state/AppProvider';
import { ACTIONS } from '../state/actions';
import WorkoutCard from '../components/WorkoutCard';

const WorkoutsPage = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    exercises: []
  });
  const [selectedExerciseId, setSelectedExerciseId] = useState('');

  const handleOpenModal = (workout = null) => {
    if (workout) {
      setEditingWorkout(workout);
      setFormData({
        name: workout.name,
        description: workout.description || '',
        exercises: workout.exercises || []
      });
    } else {
      setEditingWorkout(null);
      setFormData({
        name: '',
        description: '',
        exercises: []
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingWorkout(null);
    setFormData({
      name: '',
      description: '',
      exercises: []
    });
    setSelectedExerciseId('');
  };

  const handleAddExercise = () => {
    if (selectedExerciseId && !formData.exercises.find(ex => ex.exerciseId === selectedExerciseId)) {
      setFormData({
        ...formData,
        exercises: [...formData.exercises, { exerciseId: selectedExerciseId }]
      });
      setSelectedExerciseId('');
    }
  };

  const handleRemoveExercise = (index) => {
    setFormData({
      ...formData,
      exercises: formData.exercises.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const workoutData = {
      name: formData.name,
      description: formData.description,
      exercises: formData.exercises
    };

    if (editingWorkout) {
      dispatch({
        type: ACTIONS.UPDATE_WORKOUT,
        payload: { id: editingWorkout.id, workout: workoutData }
      });
    } else {
      const id = Date.now().toString();
      dispatch({
        type: ACTIONS.ADD_WORKOUT,
        payload: { id, workout: { id, ...workoutData } }
      });
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      dispatch({ type: ACTIONS.DELETE_WORKOUT, payload: { id } });
    }
  };

  const workouts = Object.values(state.workouts);
  const exercises = Object.values(state.exercises);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Workouts</h1>
        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Create Workout
        </button>
      </div>

      {workouts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No workouts yet. Create your first workout!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workouts.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onEdit={handleOpenModal}
              onDelete={handleDelete}
              onPlay={(id) => navigate(`/play/${id}`)}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingWorkout ? 'Edit Workout' : 'Create Workout'}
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
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Add Exercise
                </label>
                <div className="flex space-x-2">
                  <select
                    value={selectedExerciseId}
                    onChange={(e) => setSelectedExerciseId(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select an exercise</option>
                    {exercises.map((exercise) => (
                      <option key={exercise.id} value={exercise.id}>
                        {exercise.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddExercise}
                    disabled={!selectedExerciseId}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Add
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Exercises ({formData.exercises.length})
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-2">
                  {formData.exercises.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No exercises added</p>
                  ) : (
                    formData.exercises.map((ex, index) => {
                      const exercise = state.exercises[ex.exerciseId];
                      return exercise ? (
                        <div
                          key={index}
                          className="flex justify-between items-center p-2 bg-gray-50 rounded"
                        >
                          <span className="text-sm text-gray-800">{exercise.name}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveExercise(index)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      ) : null;
                    })
                  )}
                </div>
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
                  {editingWorkout ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutsPage;

