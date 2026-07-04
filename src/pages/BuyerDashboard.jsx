import React from 'react';
import { useOrders } from '../context/OrderContext';
import { Package, Truck, CheckCircle, ShoppingBag } from 'lucide-react';

const BuyerDashboard = () => {
  const { orders } = useOrders();

  const statuses = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

  const getStatusIndex = (status) => {
    return statuses.indexOf(status) >= 0 ? statuses.indexOf(status) : 0;
  };

  return (
    <div className="container py-12 animate-fade-in">
      <h2 className="text-3xl font-bold mb-8">My Dashboard</h2>
      
      <div className="glass-panel p-6 mb-8">
        <h3 className="text-xl font-bold mb-6">Order History</h3>
        
        {orders.length === 0 ? (
          <p className="text-secondary text-center py-8">You haven't placed any orders yet.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map(order => {
              const currentStep = getStatusIndex(order.status);
              
              return (
                <div key={order.id} className="border border-white/10 rounded-xl p-6 bg-white/5 transition hover:bg-white/10 shadow-lg">
                  <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                    <div>
                      <span className="font-bold text-lg text-primary">{order.id}</span>
                      <span className="text-sm text-secondary ml-4">{order.date}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl text-success">₹{order.total.toFixed(2)}</div>
                      <div className="text-xs text-secondary mt-1">{order.paymentMethod}</div>
                    </div>
                  </div>
                  
                  {/* Visual Timeline */}
                  <div className="relative mb-8 mt-4 px-4">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10 -translate-y-1/2 rounded-full"></div>
                    <div 
                      className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-1000"
                      style={{ width: `${(currentStep / (statuses.length - 1)) * 100}%` }}
                    ></div>
                    
                    <div className="flex justify-between">
                      {statuses.map((step, idx) => {
                        const isActive = idx <= currentStep;
                        const isCurrent = idx === currentStep;
                        
                        let Icon = ShoppingBag;
                        if(idx === 1) Icon = Package;
                        if(idx === 2) Icon = Truck;
                        if(idx === 3) Icon = CheckCircle;

                        return (
                          <div key={step} className="flex flex-col items-center gap-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${isActive ? 'bg-primary border-bg-card shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'bg-bg-secondary border-bg-card text-secondary'}`}>
                              <Icon size={18} className={isCurrent ? "animate-bounce" : ""} />
                            </div>
                            <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-secondary'}`}>{step}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-secondary mb-3 uppercase tracking-wider">Items in Order</h4>
                    <div className="flex flex-col gap-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm items-center">
                          <span className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-8 h-8 rounded object-cover" />
                            <span>{item.quantity}x {item.name}</span>
                          </span>
                          <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;
