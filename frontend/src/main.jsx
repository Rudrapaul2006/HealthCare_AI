import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import axios from 'axios';
import store from './Redux/store';
import './index.css';
import App from './App.jsx';

import { Toaster } from 'react-hot-toast';

axios.defaults.withCredentials = true;
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
    <Toaster position='bottom-right'/>
  </Provider>
)
