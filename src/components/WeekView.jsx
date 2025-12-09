import { getWeekDates, formatDateKey, formatDateDisplay, isToday } from '../utils/date';
import DayColumn from './DayColumn';

const WeekView = ({ currentDate, onDateChange, plan, workouts, onPlanAdd, onPlanRemove }) => {
  const weekDates = getWeekDates(currentDate);

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateChange(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateChange(newDate);
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={handlePrevWeek}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={handleToday}
            className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
          >
            Today
          </button>
          <button
            onClick={handleNextWeek}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
          >
            Next →
          </button>
        </div>
        <div className="text-lg font-semibold text-gray-800">
          {formatDateDisplay(weekDates[0]).month} {weekDates[0].getFullYear()}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-4">
        {weekDates.map((date, index) => {
          const dateKey = formatDateKey(date);
          const workoutId = plan[dateKey];
          const dateInfo = formatDateDisplay(date);
          return (
            <DayColumn
              key={dateKey}
              date={date}
              dateKey={dateKey}
              dateInfo={dateInfo}
              isToday={isToday(date)}
              workoutId={workoutId}
              workouts={workouts}
              onPlanAdd={onPlanAdd}
              onPlanRemove={onPlanRemove}
            />
          );
        })}
      </div>
    </div>
  );
};

export default WeekView;

