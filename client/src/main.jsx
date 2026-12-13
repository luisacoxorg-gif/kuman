import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import './extra.css';
import '../theme.css';
import profile from './config/profile.js';

document.title = `${profile.name} | ${profile.title}`;

// apply saved theme (or the system preference) before the first render
try {
  const saved = localStorage.getItem('theme');
  const theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', theme);
} catch {
  document.documentElement.setAttribute('data-theme', 'dark');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Always start at the top after a refresh
window.history.scrollRestoration = 'manual';
if (window.location.pathname === '/' && window.location.hash) {
  window.history.replaceState(null, '', '/');
}
window.scrollTo(0, 0);


