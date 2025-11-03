import {createSlice} from '@reduxjs/toolkit';

interface IAppState {
  hasDoneOnboarding: boolean;
}

const initialState: IAppState = {
  hasDoneOnboarding: false,
};

const appStateSlice = createSlice({
  name: 'appState',
  initialState: initialState,
  reducers: {
    setHasDoneOnboarding: (state, {payload}) => {
      return {
        ...state,
        hasDoneOnboarding: payload,
      };
    },
    resetAppState: () => {
      return initialState;
    },
  },
});


const {actions, reducer: appStateReducer} = appStateSlice;

export const {setHasDoneOnboarding, resetAppState} = actions;

export default appStateReducer;
