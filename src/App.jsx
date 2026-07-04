import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { WishlistProvider } from './context/WishlistContext';

import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
// Import other pages when ready, temporarily point to Home or empty components

const Placeholder = ({ title }) => <div className="container py-12"><h1 className="text-3xl font-bold">{title}</h1></div>;

const BuyerDashboard = React.lazy(() => import('./pages/BuyerDashboard').catch(() => ({ default: () => <Placeholder title="Buyer Dashboard" /> })));
const SellerDashboard = React.lazy(() => import('./pages/SellerDashboard').catch(() => ({ default: () => <Placeholder title="Seller Dashboard" /> })));
const Cart = React.lazy(() => import('./pages/Cart').catch(() => ({ default: () => <Placeholder title="Cart" /> })));
const Checkout = React.lazy(() => import('./pages/Checkout').catch(() => ({ default: () => <Placeholder title="Checkout" /> })));
const Login = React.lazy(() => import('./pages/Login').catch(() => ({ default: () => <Placeholder title="Login" /> })));
const Wishlist = React.lazy(() => import('./pages/Wishlist').catch(() => ({ default: () => <Placeholder title="Wishlist" /> })));

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <WishlistProvider>
          <CartProvider>
            <OrderProvider>
            <Router>
              <div className="min-h-screen flex-col flex">
                <Navbar />
                <main className="flex-1">
                  <React.Suspense fallback={<div className="container py-12">Loading...</div>}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
                      <Route path="/seller-dashboard" element={<SellerDashboard />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/login" element={<Login />} />
                    </Routes>
                  </React.Suspense>
                </main>
              </div>
            </Router>
            </OrderProvider>
          </CartProvider>
        </WishlistProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
