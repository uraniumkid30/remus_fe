import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IBankDetail} from '@services/bankDetailService';

interface IBankDetailSlice {
  allBankDetails: IBankDetail[];
  activeWithdrawal: IBankDetail | null;
  depositAccounts: IBankDetail[];
}

const initialState: IBankDetailSlice = {
  allBankDetails: [],
  activeWithdrawal: null,
  depositAccounts: [],
};

const bankDetailSlice = createSlice({
  name: 'bankDetails',
  initialState,
  reducers: {
    setAllBankDetails: (state, action: PayloadAction<IBankDetail[]>) => {
      state.allBankDetails = action.payload;
    },
    setActiveWithdrawal: (state, action: PayloadAction<IBankDetail | null>) => {
      state.activeWithdrawal = action.payload;
    },
    setDepositAccounts: (state, action: PayloadAction<IBankDetail[]>) => {
      state.depositAccounts = action.payload;
    },
    clearBankDetails: state => {
      state.allBankDetails = [];
      state.activeWithdrawal = null;
      state.depositAccounts = [];
    },
  },
});

export const {
  setAllBankDetails,
  setActiveWithdrawal,
  setDepositAccounts,
  clearBankDetails,
} = bankDetailSlice.actions;
export default bankDetailSlice.reducer;
