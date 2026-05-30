import {createSlice} from '@reduxjs/toolkit';

interface IPaymentVerifiedMethod {
  action: ((pin: string) => void) | null,
  navigateToRoute: string | null
}

const initialState: IPaymentVerifiedMethod = {
  action: null,
  navigateToRoute: null,
};

const onPaymentVerify = createSlice({
  name: "onPaymentVerify",
  initialState,
  reducers: {
    setVerifiedAction: (state, {payload}) => {
      return payload;
    },
    setVerifiedActionMethod: (state, {payload}) => {
      return {
        ...state,
        action: payload
      }
    },
  }
});

const {actions, reducer: onPaymentVerifiedReducer} = onPaymentVerify;

export const {setVerifiedAction, setVerifiedActionMethod} = actions;

export default onPaymentVerifiedReducer;


