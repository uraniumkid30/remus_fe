import {createSlice} from '@reduxjs/toolkit';
import type {AppDispatch, RootState} from '@shared/state/store';
import {authService} from '@services/authService';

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

/**
 * Pulls the latest wallet (with the up-to-date balance) from the profile
 * endpoint and writes it into the store. Call this whenever the balance may
 * have changed — on dashboard focus, and after any transfer / withdrawal /
 * top-up / QR payment succeeds.
 */
export const refreshWallet =
  () => async (dispatch: AppDispatch, getState: () => RootState) => {
    try {
      const {data} = await authService.getProfile();
      const wallet = data?.user?.wallet;
      if (wallet) {
        // The profile endpoint returns a subset of the wallet, so merge it onto
        // the fuller object stored at login rather than replacing it — this
        // updates the balance without dropping fields like virtual_account_id.
        const current = getState().wallet.data;
        dispatch(setWallet({...current, ...wallet}));
      }
    } catch {
      // Keep the last known balance if the refresh fails.
    }
  };

export default walletSlice.reducer;
