import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle, Truck, QrCode, Coins } from 'lucide-react';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user, addCoins, spendCoins } = useAuth();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'COD' or 'UPI'
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [useCoins, setUseCoins] = useState(false);

  const subtotal = getCartTotal();
  // Allow using coins in multiples of 10. 10 coins = 10 rupees.
  const maxCoinsToUse = Math.floor(user.coins / 10) * 10;
  const coinDiscount = useCoins ? maxCoinsToUse : 0;
  
  const total = Math.max(0, subtotal + 10 - coinDiscount); // including shipping
  const coinsEarned = Math.floor(total / 100); // 1 coin per 100 rupees spent

  const handlePayment = (e) => {
    e.preventDefault();
    if (cart.length === 0 || !address) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      addOrder({
        total: total,
        status: 'Order Placed',
        paymentMethod: paymentMethod,
        address: address,
        items: [...cart]
      });
      if (useCoins && maxCoinsToUse > 0) {
        spendCoins(maxCoinsToUse);
      }
      addCoins(coinsEarned);
      clearCart();
    }, 2000);
  };

  if (success) {
    return (
      <div className="container py-20 text-center animate-fade-in">
        <CheckCircle size={64} className="text-success mx-auto mb-6" />
        <h2 className="text-4xl font-bold mb-4">Order Successful!</h2>
        <p className="text-secondary mb-4">Your order has been placed and is being processed.</p>
        <div className="bg-white/5 border border-warning/20 text-warning p-4 rounded-lg inline-flex items-center gap-2 mb-8">
          <Coins /> You earned <strong>{coinsEarned} NexMart Coins</strong> on this purchase!
        </div>
        <br/>
        <button className="btn btn-primary" onClick={() => navigate('/buyer-dashboard')}>
          View Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container py-12 animate-fade-in">
      <h2 className="text-3xl font-bold mb-8">Checkout</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
          {/* Address Section */}
          <div className="glass-panel p-6">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Truck /> Shipping Address</h3>
            <div className="input-group">
              <label className="input-label">Full Address</label>
              <textarea 
                required 
                className="input-field min-h-[100px]" 
                placeholder="Enter your complete shipping address..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>
          </div>

          {/* Payment Section */}
          <div className="glass-panel p-6">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><CreditCard /> Payment Method</h3>
            
            <div className="flex gap-4 mb-6">
              <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md cursor-pointer border transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/10 text-primary' : 'border-white/10 text-secondary hover:bg-white/5'}`}>
                <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="hidden" />
                <Truck size={18} /> Cash on Delivery
              </label>
              <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md cursor-pointer border transition-all ${paymentMethod === 'UPI' ? 'border-primary bg-primary/10 text-primary' : 'border-white/10 text-secondary hover:bg-white/5'}`}>
                <input type="radio" name="payment" value="UPI" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="hidden" />
                <QrCode size={18} /> UPI Payment
              </label>
            </div>

            {paymentMethod === 'UPI' && (
              <div className="text-center p-6 border border-white/10 rounded-md mb-6 bg-white/5">
                <p className="mb-4 text-sm text-secondary">Scan the QR code to pay using any UPI app</p>
                {/* Mock QR Code */}
                <div className="bg-white p-4 inline-block rounded-md mb-4">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=nexmart@upi&pn=NexMart&am=10.00" alt="UPI QR Code" className="w-32 h-32" />
                </div>
                <p className="font-bold">₹{total.toFixed(2)}</p>
              </div>
            )}

            <button 
              onClick={handlePayment}
              className="btn btn-primary w-full justify-center py-3 text-lg"
              disabled={isProcessing || cart.length === 0 || !address.trim()}
            >
              {isProcessing ? 'Processing...' : (paymentMethod === 'UPI' ? `Simulate UPI Payment (₹${total.toFixed(2)})` : `Place Order (₹${total.toFixed(2)})`)}
            </button>
          </div>
        </div>
        
        <div>
          <div className="glass-panel p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} className="flex justify-between py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <span className="text-secondary">{item.quantity}x {item.name}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between py-2 mt-2">
              <span className="text-secondary">Shipping</span>
              <span>₹10.00</span>
            </div>

            {/* Loyalty Coins Section */}
            {user.coins >= 10 && (
              <div className="mt-4 p-4 border border-warning/20 bg-warning/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2 text-warning font-bold"><Coins size={18}/> NexMart Coins</span>
                  <span className="text-sm">Balance: {user.coins}</span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" checked={useCoins} onChange={(e) => setUseCoins(e.target.checked)} className="rounded" />
                  Redeem {maxCoinsToUse} coins for ₹{maxCoinsToUse} off
                </label>
              </div>
            )}

            {useCoins && coinDiscount > 0 && (
              <div className="flex justify-between py-2 text-warning font-bold">
                <span>Coins Discount</span>
                <span>-₹{coinDiscount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between py-4 font-bold text-xl border-t mt-2" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <span>Total</span>
              <span className="text-success">₹{total.toFixed(2)}</span>
            </div>
            
            <div className="text-center mt-4 text-sm text-secondary">
              You will earn <strong className="text-warning">{coinsEarned} coins</strong> on this order.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
