import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.js';
import Navigation from './components/Navigation.js';
import Products from './pages/Products.js';
import CartPage from './pages/Cart.js';
import Checkout from './pages/Checkout.js';

const App: React.FC = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main className="py-8">
            <Routes>
              <Route path="/" element={<Products />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
            <div className="container mx-auto px-4 text-center">
              <p>© 2025 E-Commerce Store. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;