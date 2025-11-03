import {createSlice} from '@reduxjs/toolkit';

export interface IUser {
  firstname: string;
  lastname: string;
  phone_number: string;
  email: string;
};
interface IAuthSlice {
  user: IUser | null,
  isLoggedIn: boolean,
  accessToken: string | null
}

const initialState: IAuthSlice = {
  user: null,
  isLoggedIn: false,
  accessToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.isLoggedIn = true;
      state.accessToken = action.payload.accessToken;
    },
    setLogout: state => {
      state.user = null;
      state.isLoggedIn = false;
      state.accessToken = null;
    },
  },
});

export const {login, setLogout} = authSlice.actions;
export default authSlice.reducer;
