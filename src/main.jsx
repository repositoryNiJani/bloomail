import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import '../flower.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);

registerSW({
  immediate: true
});
