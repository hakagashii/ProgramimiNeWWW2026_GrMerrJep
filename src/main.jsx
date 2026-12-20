import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Stilet globale importohen të parat, që stilet e komponentëve (të importuara më pas) të kenë përparësi
import './styles/global.css';
import { AuthProvider } from './context/AuthContext';
import { MarketProvider } from './context/MarketContext';
import App from './App';

// Pika e hyrjes së aplikacionit:
// - BrowserRouter mban URL-në e shfletuesit të sinkronizuar me faqet (React Router)
// - AuthProvider dhe MarketProvider u japin të dhënat globale të gjithë komponentëve
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <MarketProvider>
          <App />
        </MarketProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
