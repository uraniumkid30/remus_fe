import {createSlice} from '@reduxjs/toolkit';

export interface ICurrentTier {
  tier: string;
  level: number;
  required_percentage: number;
  progress: number;
  completed: string[];
  missing: string[];
  eligible_for_upgrade: boolean;
  weighted_score: number;
  total_weight: number;
}

export interface INextTier {
  next_tier: string;
  level: number;
  description: string;
  required_percentage: number;
  requirements: any[];
}

interface ITierSlice {
  current: ICurrentTier | null;
  next: INextTier | null;
}

const initialState: ITierSlice = {
  current: null,
  next: null,
};

const tierSlice = createSlice({
  name: 'tier',
  initialState,
  reducers: {
    setTier: (state, action) => {
      state.current = action.payload.current_tier;
      state.next = action.payload.next_tier;
    },
    clearTier: state => {
      state.current = null;
      state.next = null;
    },
  },
});

export const {setTier, clearTier} = tierSlice.actions;
export default tierSlice.reducer;
