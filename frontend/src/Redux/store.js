import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

export let store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;
