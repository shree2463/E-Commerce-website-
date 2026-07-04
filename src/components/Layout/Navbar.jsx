import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Store, User, LogOut, PackageSearch, LayoutDashboard, Heart, Coins } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="glass-panel" style={{ padding: '1rem', position: 'sticky', top: '0', zIndex: 50, borderRadius: '0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Store className="text-primary" size={28} />
          <span className="text-xl font-bold">NexMart</span>
        </Link>

        <div className="flex items-center gap-6">
          {user.role === 'guest' ? (
            <div className="flex gap-4">
              <Link to="/login" className="btn btn-primary"><User size={18} /> Login</Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm text-secondary">Hello, {user.name}</span>
              
              {user.role === 'buyer' && (
                <>
                  <div className="flex items-center gap-1 text-accent-warning mr-2" title="NexMart Coins">
                    <Coins size={18} /> <span className="font-bold">{user.coins}</span>
                  </div>
                  <Link to="/wishlist" className="btn btn-secondary p-2" title="Wishlist">
                    <Heart size={18} />
                  </Link>
                  <Link to="/buyer-dashboard" className="btn btn-secondary hidden md:flex">
                    <LayoutDashboard size={18} /> Dashboard
                  </Link>
                  <Link to="/cart" className="btn btn-primary" style={{ position: 'relative' }}>
                    <ShoppingCart size={18} /> Cart
                    {cartItemsCount > 0 && (
                      <span className="badge badge-warning" style={{ position: 'absolute', top: '-8px', right: '-8px', fontSize: '0.65rem' }}>
                        {cartItemsCount}
                      </span>
                    )}
                  </Link>
                </>
              )}
              
              {user.role === 'seller' && (
                <Link to="/seller-dashboard" className="btn btn-primary">
                  <PackageSearch size={18} /> Seller Dashboard
                </Link>
              )}

              <button className="btn btn-danger" onClick={() => { logout(); navigate('/'); }}>
                <LogOut size={18} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
