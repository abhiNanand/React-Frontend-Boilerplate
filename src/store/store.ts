import {configureStore} from '@reduxjs/toolkit';
import authSliceReducer from './authSlice';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage

const persistConfig = {
  key: "auth",
  storage,
  whitelist: ["token"], // only persist the token field (if you have more in slice)
};

const persistedReducer = persistReducer(persistConfig, authSliceReducer);

export const store = configureStore({
  reducer:{
auth: persistedReducer, // 👈 wrap your reducer  
 },
 middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
export const persistor = persistStore(store); // 👈 used in main.tsx

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
