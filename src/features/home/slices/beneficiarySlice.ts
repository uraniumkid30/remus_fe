import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IBeneficiary, IBeneficiaryListResponse} from '@services/beneficiaryService';

interface IBeneficiarySlice {
  results: IBeneficiary[];
  count: number;
}

const initialState: IBeneficiarySlice = {
  results: [],
  count: 0,
};

const beneficiarySlice = createSlice({
  name: 'beneficiaries',
  initialState,
  reducers: {
    setBeneficiaries: (state, action: PayloadAction<IBeneficiaryListResponse>) => {
      state.results = action.payload.results;
      state.count = action.payload.count;
    },
    addBeneficiary: (state, action: PayloadAction<IBeneficiary>) => {
      const exists = state.results.some(b => b.id === action.payload.id);
      if (!exists) {
        state.results.push(action.payload);
        state.count += 1;
      }
    },
    clearBeneficiaries: state => {
      state.results = [];
      state.count = 0;
    },
  },
});

export const {setBeneficiaries, addBeneficiary, clearBeneficiaries} =
  beneficiarySlice.actions;
export default beneficiarySlice.reducer;
