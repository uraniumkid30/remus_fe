import {createSlice} from '@reduxjs/toolkit';

export interface IWallet {
  id: string;
  wallet_id: string;
  amount: string;
  bonus: string;
  status: string;
  currency: string;
  virtual_account_id: string;
  virtual_bank: string;
  overdraft_limit: string;
  overdraft: string;
  allow_overdraft: boolean;
  owner: string;
  created_at: string;
  updated_at: string;
}

interface IWalletSlice {
  data: IWallet | null;
}

const initialState: IWalletSlice = {
  data: null,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWallet: (state, action) => {
      state.data = action.payload;
    },
    clearWallet: state => {
      state.data = null;
    },
  },
});

export const {setWallet, clearWallet} = walletSlice.actions;
export default walletSlice.reducer;
