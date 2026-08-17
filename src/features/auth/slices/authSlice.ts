import {createSlice} from '@reduxjs/toolkit';

interface IAuthSlice {
  id: string | null;
  username: string | null;
  token: string | null;
  refreshToken: string | null;
  isLoggedIn: boolean;
  pendingEmail: string | null;
  pendingPhoneNumber: string | null;
}

const initialState: IAuthSlice = {
  id: null,
  username: null,
  token: null,
  refreshToken: null,
  isLoggedIn: false,
  pendingEmail: null,
  pendingPhoneNumber: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.isLoggedIn = true;
      state.pendingEmail = null;
      state.pendingPhoneNumber = null;
    },
    setTokens: (state, action) => {
      state.token = action.payload.token;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
      }
    },
    setLogout: state => {
      state.id = null;
      state.username = null;
      state.token = null;
      state.refreshToken = null;
      state.isLoggedIn = false;
      state.pendingEmail = null;
      state.pendingPhoneNumber = null;
    },
    setPendingUser: (state, action) => {
      state.pendingEmail = action.payload.email ?? null;
      state.pendingPhoneNumber = action.payload.phoneNumber ?? null;
    },
  },
});

export const {login, setTokens, setLogout, setPendingUser} = authSlice.actions;
export default authSlice.reducer;
