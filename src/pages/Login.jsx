import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, User, PackageSearch } from 'lucide-react';

const Login = () => {
  const [activeTab, setActiveTab] = useState('buyer'); // 'buyer' or 'seller'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Simulate successful login
    login(email, password, activeTab);
    
    // Redirect based on role
    if (activeTab === 'buyer') {
      navigate('/buyer-dashboard');
    } else {
      navigate('/seller-dashboard');
    }
  };

  return (
    <div className="container py-12 flex justify-center items-center min-h-[calc(100vh-80px)] animate-fade-in">
      <div className="glass-panel p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Store className="text-primary mx-auto mb-4" size={48} />
          <h2 className="text-3xl font-bold">Welcome Back</h2>
          <p className="text-secondary mt-2">Login to your NexMart account</p>
        </div>

        {/* Tabs */}
        <div className="flex mb-6 bg-background rounded-lg p-1 border border-white/10">
          <button 
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${activeTab === 'buyer' ? 'bg-primary text-white' : 'text-secondary hover:text-white'}`}
            onClick={() => { setActiveTab('buyer'); setError(''); }}
            type="button"
          >
            <User size={18} /> Buyer
          </button>
          <button 
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${activeTab === 'seller' ? 'bg-primary text-white' : 'text-secondary hover:text-white'}`}
            onClick={() => { setActiveTab('seller'); setError(''); }}
            type="button"
          >
            <PackageSearch size={18} /> Seller
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-200 border border-red-500/50 p-3 rounded-md mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input 
              type="email" 
              required 
              className="input-field" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Password</label>
            <input 
              type="password" 
              required 
              className="input-field" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-full justify-center py-3 text-lg mt-6">
            Login as {activeTab === 'buyer' ? 'Buyer' : 'Seller'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-secondary text-sm">
          <p>Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
