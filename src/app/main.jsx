import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '../styles/global.css';
import App from './App.jsx';
import { CartProvider } from '../context/CartContext.jsx';
import { WishlistProvider } from '../context/WishlistContext.jsx';
import { AccountProvider } from '../context/AccountContext.jsx';
import brand from '../config/brand.js';

document.title = `${brand.tagline} – ${brand.name}`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <WishlistProvider>
        <CartProvider>
          <AccountProvider>
            <App />
          </AccountProvider>
        </CartProvider>
      </WishlistProvider>
    </BrowserRouter>
  </StrictMode>,
);
