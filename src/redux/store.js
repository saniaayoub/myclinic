// store.js
import {configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authReducer from './actions'; // Adjust the path to your authSlice

const persistConfig = {
  key: 'root',
  storage: AsyncStorage, // Use AsyncStorage for React Native
  whitelist: ['auth'], // Specify which reducers to persist
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedReducer, // Use the persisted reducer for auth
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredPaths: ['auth.rbsheetRef'], // Adjust the path as necessary

        ignoredActions: [
          'persist/FLUSH',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PERSIST',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }),
});
store.subscribe(() => {
  // console.log('Current state:', store.getState());
});
// store?.subscribe()
export const persistor = persistStore(store);
persistor.persist();
persistor
  .flush()
  .then(() => {
    console.log('Rehydration complete');
  })
  .catch(error => {
    console.error('Rehydration failed', error);
  });
