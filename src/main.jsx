import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import App from './App.jsx';
import { ApplicationProvider } from './context/ApplicationContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ApplicationProvider>
        <App />
        <ToastContainer position="bottom-right" theme="dark" />
      </ApplicationProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
