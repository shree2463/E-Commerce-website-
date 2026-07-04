import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container py-12 text-center animate-fade-in">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-secondary mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-12 animate-fade-in">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="glass-panel p-6 flex flex-col gap-4">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-secondary text-sm">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-sm text-secondary">Qty: {item.quantity}</p>
                </div>
                <button 
                  className="btn btn-danger ml-4"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="glass-panel p-6">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2">
              <span className="text-secondary">Subtotal</span>
              <span>₹{getCartTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-secondary">Shipping</span>
              <span>₹10.00</span>
            </div>
            <div className="flex justify-between mb-6 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <span className="font-bold">Total</span>
              <span className="font-bold text-xl text-success">₹{(getCartTotal() + 10).toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-primary w-full justify-center"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
