import { useState } from 'react';
import { useApp } from '../state/AppProvider';
import { ACTIONS } from '../state/actions';
import WeekView from '../components/WeekView';

const PlannerPage = () => {
  const { state, dispatch } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());

  const handlePlanAdd = (dateKey, workoutId) => {
    dispatch({
      type: ACTIONS.PLAN_ADD,
      payload: { dateKey, workoutId }
    });
  };

  const handlePlanRemove = (dateKey, workoutId) => {
    dispatch({
      type: ACTIONS.PLAN_REMOVE,
      payload: { dateKey, workoutId }
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Weekly Planner</h1>
      <WeekView
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        plan={state.plan}
        workouts={state.workouts}
        onPlanAdd={handlePlanAdd}
        onPlanRemove={handlePlanRemove}
      />
    </div>
  );
};

export default PlannerPage;

