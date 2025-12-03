import {combineReducers, configureStore} from '@reduxjs/toolkit';
import authReducer from '@features/auth/slices/authSlice.ts';
import appStateReducer from '@features/auth/slices/appState.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore} from 'redux-persist';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import onPaymentVerifiedReducer from '@features/payment/paymentSlices/onPaymentVerify.ts';

const reducers = combineReducers({
  auth: authReducer,
  appState: appStateReducer,
  onPaymentVerify: onPaymentVerifiedReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['appState', 'auth'],
};

const persistedReducer = persistReducer(persistConfig, reducers);


const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== 'production',
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      // Disabling serializable check for specific actions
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
