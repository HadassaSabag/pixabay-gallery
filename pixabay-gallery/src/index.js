/**
 * Application Entry Point
 * 
 * This file initializes and renders the React application.
 * It wraps the App component with Redux Provider to enable global state management.
 * 
 * Main Components:
 * - App: The root component of the application.
 * - Provider: Supplies the Redux store to the app.
 * 
 * Additional:
 * - reportWebVitals: Used for measuring app performance.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import { store } from './store/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <Provider store={store}>
    <App />
   </Provider>
  </React.StrictMode>
);
// Measure performance 
reportWebVitals();

