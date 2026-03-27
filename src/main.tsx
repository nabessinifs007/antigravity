import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { KendoProvider } from './store/KendoContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KendoProvider>
      <App />
    </KendoProvider>
  </StrictMode>,
)
