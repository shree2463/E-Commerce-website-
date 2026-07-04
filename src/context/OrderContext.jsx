import React, { createContext, useState, useContext } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-12345',
      date: '2026-05-01',
      total: 299.99,
      status: 'Delivered',
      items: [
        { id: 1, name: 'Wireless Noise-Canceling Headphones', quantity: 1, price: 299.99, sellerId: 3 }
      ]
    }
  ]);

  const addOrder = (order) => {
    setOrders([{ ...order, id: `ORD-${Math.floor(Math.random() * 100000)}`, date: new Date().toISOString().split('T')[0] }, ...orders]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(orders.map(order => order.id === orderId ? { ...order, status } : order));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};
