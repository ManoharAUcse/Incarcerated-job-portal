import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Netflix-style CSS with background
import App from './App';
import reportWebVitals from './reportWebVitals';

// Create root element for React 18+
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main App component inside StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Performance measurement (optional)
reportWebVitals(); 
