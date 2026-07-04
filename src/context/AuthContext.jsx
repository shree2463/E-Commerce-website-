import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // Roles: 'guest', 'buyer', 'seller'
  const [user, setUser] = useState({
    id: 1,
    name: 'Guest User',
    role: 'guest',
    coins: 0
  });

  const login = (email, password, role) => {
    setUser({ id: Math.floor(Math.random() * 100), name: email.split('@')[0], role: role, coins: role === 'buyer' ? 50 : 0 });
  };

  const addCoins = (amount) => {
    setUser(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const spendCoins = (amount) => {
    setUser(prev => ({ ...prev, coins: Math.max(0, prev.coins - amount) }));
  };

  const logout = () => {
    setUser({ id: 1, name: 'Guest User', role: 'guest', coins: 0 });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, addCoins, spendCoins }}>
      {children}
    </AuthContext.Provider>
  );
};
