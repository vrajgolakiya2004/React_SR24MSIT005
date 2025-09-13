// Entry point of the app.
// Connects our app (App.jsx) to the webpage (index.html).
// Wraps the app with Redux Provider so that components can use global state.
// Imports Bootstrap CSS.

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);