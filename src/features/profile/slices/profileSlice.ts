import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface IProfile {
  profile_picture: string;
  date_of_birth: string | null;
  show_dob_public: boolean;
  customer_id: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
  qr_image?: string;
  gender?: string;
  address?: string;
}

interface IProfileSlice {
  data: IProfile | null;
}

const initialState: IProfileSlice = {
  data: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<Partial<IProfile>>) => {
      state.data = {...(state.data || {} as IProfile), ...action.payload};
    },
    clearProfile: state => {
      state.data = null;
    },
  },
});

export const {setProfile, clearProfile} = profileSlice.actions;
export default profileSlice.reducer;
