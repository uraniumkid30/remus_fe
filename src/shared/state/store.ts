import {combineReducers, configureStore} from '@reduxjs/toolkit';
import authReducer from '@features/auth/slices/authSlice.ts';
import appStateReducer from '@features/auth/slices/appState.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore} from 'redux-persist';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import onPaymentVerifiedReducer from '@features/payment/paymentSlices/onPaymentVerify.ts';
import walletReducer from '@features/home/slices/walletSlice.ts';
import profileReducer from '@features/profile/slices/profileSlice.ts';
import tierReducer from '@features/profile/slices/tierSlice.ts';
import transactionReducer from '@features/home/slices/transactionSlice.ts';
import bankDetailReducer from '@features/home/slices/bankDetailSlice.ts';
import beneficiaryReducer from '@features/home/slices/beneficiarySlice.ts';

const reducers = combineReducers({
  auth: authReducer,
  appState: appStateReducer,
  onPaymentVerify: onPaymentVerifiedReducer,
  wallet: walletReducer,
  profile: profileReducer,
  tier: tierReducer,
  transactions: transactionReducer,
  bankDetails: bankDetailReducer,
  beneficiaries: beneficiaryReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['appState', 'auth', 'wallet', 'profile', 'tier', 'transactions', 'bankDetails', 'beneficiaries'],
};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
