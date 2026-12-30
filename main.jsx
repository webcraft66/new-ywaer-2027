import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/berkshire-swash/latin-400.css';
import '@fontsource/fredoka/latin-400.css';
import '@fontsource/fredoka/latin-600.css';
import '@fontsource/lilita-one/latin-400.css';
import App from './App.jsx';
import './styles/base.css';
import './styles/sky.css';
import './styles/gift.css';
import './styles/characters.css';
import './styles/scenes.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
