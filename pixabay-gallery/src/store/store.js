/**
 * Redux Store Configuration
 * 
 * This file sets up the Redux store for the application using Redux Toolkit.
 * The store manages the global state, including image data fetched from Pixabay.
 * 
 * Reducers:
 * - images: Handles image-related state and actions (see imagesSlice.js).
 * 
 * Usage:
 * Import and use the `store` in your application's entry point to provide state management.
 */

import { configureStore } from '@reduxjs/toolkit';
import imagesReducer from '../slices/imagesSlice';

// Create and export the Redux store
export const store = configureStore({
  reducer: {
    images: imagesReducer,
  },
});
