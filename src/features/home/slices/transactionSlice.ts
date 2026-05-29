import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ITransaction} from '@services/walletService';

interface ITransactionSlice {
  data: ITransaction[];
  isLoading: boolean;
}

const initialState: ITransactionSlice = {
  data: [],
  isLoading: false,
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setTransactions: (state, action: PayloadAction<ITransaction[]>) => {
      state.data = action.payload;
    },
    clearTransactions: state => {
      state.data = [];
    },
    setTransactionsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {setTransactions, clearTransactions, setTransactionsLoading} =
  transactionSlice.actions;
export default transactionSlice.reducer;
