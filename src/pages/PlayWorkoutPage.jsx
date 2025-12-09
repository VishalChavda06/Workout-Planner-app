import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../state/AppProvider';
import { ACTIONS } from '../state/actions';
import Timer from '../components/Timer';
import { formatDateKey } from '../utils/date';

const PlayWorkoutPage = () => {
  const { workoutId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const workout = state.workouts[workoutId];

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!workout) {
      navigate('/workouts');
      return;
    }
    setStartTime(Date.now());
  }, [workout, navigate]);

  if (!workout) return null;

  const exercises = workout.exercises
    .map(ex => {
      const exercise = state.exercises[ex.exerciseId];
      return exercise ? { ...exercise, ...ex } : null;
    })
    .filter(Boolean);

  if (exercises.length === 0) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-lg text-gray-500 mb-4">This workout has no exercises.</p>
          <button
            onClick={() => navigate('/workouts')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Workouts
          </button>
        </div>
      </div>
    );
  }

  const currentExercise = exercises[currentExerciseIndex];
  const totalSets = currentExercise?.sets || 0;
  const isLastSet = currentSet === totalSets;
  const isLastExercise = currentExerciseIndex === exercises.length - 1;

  const handleNextSet = () => {
    if (isLastSet) {
      if (isLastExercise) {
        handleComplete();
      } else {
        setIsResting(true);
        setIsTimerActive(false);
      }
    } else {
      setCurrentSet(currentSet + 1);
      setIsResting(false);
      setIsTimerActive(false);
    }
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
      setIsResting(false);
      setIsTimerActive(false);
    }
  };

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      const prevExercise = exercises[currentExerciseIndex - 1];
      setCurrentSet(prevExercise?.sets || 1);
      setIsResting(false);
      setIsTimerActive(false);
    }
  };

  const handleRestComplete = () => {
    setIsResting(false);
    setIsTimerActive(false);
    if (isLastExercise) {
      handleComplete();
    } else {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
    }
  };

  const handleComplete = () => {
    const duration = Math.floor((Date.now() - startTime) / 1000);
    dispatch({
      type: ACTIONS.LOG_HISTORY,
      payload: {
        entry: {
          date: formatDateKey(new Date()),
          workoutId: workoutId,
          completed: true,
          duration: duration
        }
      }
    });
    setCompleted(true);
  };

  const handleFinish = () => {
    navigate('/workouts');
  };

  if (completed) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto text-center py-12">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Workout Complete!</h2>
          <p className="text-lg text-gray-600 mb-6">
            Great job completing "{workout.name}"!
          </p>
          <button
            onClick={handleFinish}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            Back to Workouts
          </button>
        </div>
      </div>
    );
  }

  const timerSeconds = isResting ? currentExercise.restSeconds : (currentExercise.duration || 0);

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => navigate('/workouts')}
            className="text-blue-600 hover:text-blue-800 mb-4"
          >
            ← Back to Workouts
          </button>
          <h1 className="text-3xl font-bold text-gray-800">{workout.name}</h1>
          <p className="text-gray-600 mt-2">
            Exercise {currentExerciseIndex + 1} of {exercises.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {!isResting ? (
            <>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {currentExercise.name}
                </h2>
                <p className="text-gray-600">
                  Set {currentSet} of {totalSets}
                </p>
              </div>

              <div className="mb-8">
                {currentExercise.reps ? (
                  <div className="text-center">
                    <div className="text-6xl font-bold text-blue-600 mb-4">
                      {currentExercise.reps}
                    </div>
                    <p className="text-xl text-gray-600">Reps</p>
                  </div>
                ) : currentExercise.duration ? (
                  <Timer
                    initialSeconds={currentExercise.duration}
                    isActive={isTimerActive}
                    onPause={() => setIsTimerActive(false)}
                    onResume={() => setIsTimerActive(true)}
                    onComplete={handleNextSet}
                  />
                ) : (
                  <div className="text-center">
                    <p className="text-xl text-gray-600">Complete this set</p>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={handlePreviousExercise}
                  disabled={currentExerciseIndex === 0}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>
                <button
                  onClick={handleNextSet}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isLastSet && isLastExercise ? 'Complete Workout' : isLastSet ? 'Next Exercise' : 'Next Set'}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Rest Time</h2>
              <Timer
                initialSeconds={currentExercise.restSeconds}
                isActive={isTimerActive}
                onPause={() => setIsTimerActive(false)}
                onResume={() => setIsTimerActive(true)}
                onComplete={handleRestComplete}
              />
              <button
                onClick={handleRestComplete}
                className="mt-6 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Skip Rest
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayWorkoutPage;

