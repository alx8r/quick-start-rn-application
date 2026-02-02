import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore, Store } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import leaderboardReducer from 'screens/LeaderboardScreen/store';
import { leaderboardService } from 'screens/LeaderboardScreen/store/services';
import signInReducer from 'screens/SignInScreen/store';
import { signInService } from 'screens/SignInScreen/store/services';
import globalReducer from 'store/global';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['globalReducer'],
  blacklist: ['signInReducer', 'signUpReducer'],
};

const reducers = {
  globalReducer,
  signInReducer,
  leaderboardReducer,
};

const services = {
  [signInService.reducerPath]: signInService.reducer,
  [leaderboardService.reducerPath]: leaderboardService.reducer,
};

export const rootReducer = combineReducers({
  ...reducers,
  ...services,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const setupStore = () =>
  configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      })
        .concat(signInService.middleware)
        .concat(leaderboardService.middleware),
  });

export const setupPersistor = (store: Store) => persistStore(store);
