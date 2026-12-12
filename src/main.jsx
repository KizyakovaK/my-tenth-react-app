import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext.jsx';
import App from './App.jsx';
import './styles/variables.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <FinanceProvider><App /></FinanceProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
