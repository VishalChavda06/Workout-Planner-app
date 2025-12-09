import { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { workoutReducer, initialState } from './reducer';
import { loadState, saveState } from '../utils/storage';
import { ACTIONS } from './actions';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(workoutReducer, initialState);
  const isInitialMount = useRef(true);

  useEffect(() => {
    const savedState = loadState();
    dispatch({ type: ACTIONS.LOAD_STATE, payload: savedState });
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveState(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

