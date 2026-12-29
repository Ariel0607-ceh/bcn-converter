import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import App from './App';
import '../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          background: '#111',
          color: '#F0D9A0',
          border: '1px solid rgba(200, 169, 126, 0.3)',
        },
      }}
    />
  </StrictMode>,
);
