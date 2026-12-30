import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/instrument-sans/latin-400.css';
import '@fontsource/instrument-sans/latin-600.css';
import '@fontsource/mulish/latin-700.css';
import '@fontsource/spline-sans-mono/latin-600.css';
import '@fontsource/spline-sans-mono/latin-700.css';

import './styles/tokens.css';
import './styles/global.css';
import './styles/typography.css';
import './styles/ui.css';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Elemento #root não encontrado.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
