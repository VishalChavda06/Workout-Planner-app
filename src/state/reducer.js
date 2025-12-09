import { ACTIONS } from './actions';

export const initialState = {
  exercises: {},
  workouts: {},
  plan: {},
  history: []
};

export const workoutReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.LOAD_STATE:
      return action.payload;

    case ACTIONS.ADD_EXERCISE: {
      const { id, exercise } = action.payload;
      return {
        ...state,
        exercises: {
          ...state.exercises,
          [id]: exercise
        }
      };
    }

    case ACTIONS.UPDATE_EXERCISE: {
      const { id, exercise } = action.payload;
      return {
        ...state,
        exercises: {
          ...state.exercises,
          [id]: { ...state.exercises[id], ...exercise }
        }
      };
    }

    case ACTIONS.DELETE_EXERCISE: {
      const { id } = action.payload;
      const newExercises = { ...state.exercises };
      delete newExercises[id];
      
      // Remove exercise from all workouts
      const newWorkouts = { ...state.workouts };
      Object.keys(newWorkouts).forEach(workoutId => {
        newWorkouts[workoutId] = {
          ...newWorkouts[workoutId],
          exercises: newWorkouts[workoutId].exercises.filter(ex => ex.exerciseId !== id)
        };
      });

      return {
        ...state,
        exercises: newExercises,
        workouts: newWorkouts
      };
    }

    case ACTIONS.ADD_WORKOUT: {
      const { id, workout } = action.payload;
      return {
        ...state,
        workouts: {
          ...state.workouts,
          [id]: workout
        }
      };
    }

    case ACTIONS.UPDATE_WORKOUT: {
      const { id, workout } = action.payload;
      return {
        ...state,
        workouts: {
          ...state.workouts,
          [id]: { ...state.workouts[id], ...workout }
        }
      };
    }

    case ACTIONS.DELETE_WORKOUT: {
      const { id } = action.payload;
      const newWorkouts = { ...state.workouts };
      delete newWorkouts[id];
      
      // Remove from plan
      const newPlan = { ...state.plan };
      Object.keys(newPlan).forEach(dateKey => {
        if (newPlan[dateKey] === id) {
          delete newPlan[dateKey];
        }
      });

      return {
        ...state,
        workouts: newWorkouts,
        plan: newPlan
      };
    }

    case ACTIONS.PLAN_ADD: {
      const { dateKey, workoutId } = action.payload;
      const existing = state.plan[dateKey];
      const list = Array.isArray(existing)
        ? existing
        : existing
          ? [existing]
          : [];
      if (list.includes(workoutId)) return state;
      return {
        ...state,
        plan: {
          ...state.plan,
          [dateKey]: [...list, workoutId]
        }
      };
    }

    case ACTIONS.PLAN_REMOVE: {
      const { dateKey, workoutId } = action.payload;
      const newPlan = { ...state.plan };
      if (workoutId) {
        const existing = newPlan[dateKey];
        const list = Array.isArray(existing) ? existing : existing ? [existing] : [];
        const filtered = list.filter(id => id !== workoutId);
        if (filtered.length > 0) {
          newPlan[dateKey] = filtered;
        } else {
          delete newPlan[dateKey];
        }
      } else {
        delete newPlan[dateKey];
      }
      return {
        ...state,
        plan: newPlan
      };
    }

    case ACTIONS.LOG_HISTORY: {
      const { entry } = action.payload;
      return {
        ...state,
        history: [...state.history, entry]
      };
    }

    default:
      return state;
  }
};

