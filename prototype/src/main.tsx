import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Tokens, fontes e estilos base vêm do design system.
import '@clube-do-jogo/design-system/styles/global.css';
import { App } from './App';
import './app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
