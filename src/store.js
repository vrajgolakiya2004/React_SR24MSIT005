// Creates a Redux store (like a global box to hold todos).
// Every component can access or update this store.

import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

window.store = store;
//Write store.getState() in Browser Console for checking Redux Store.