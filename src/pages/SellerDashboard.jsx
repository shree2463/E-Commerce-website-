import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit, Trash2, TrendingUp, DollarSign, Package } from 'lucide-react';

const SellerDashboard = () => {
  const { products, addProduct, deleteProduct } = useProducts();
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', price: '', category: '', description: '', image: ''
  });

  const sellerProducts = products.filter(p => p.sellerId === user.id);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({...newProduct, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    addProduct({
      ...newProduct,
      price: parseFloat(newProduct.price),
      sellerId: user.id
    });
    setShowAddForm(false);
    setNewProduct({ name: '', price: '', category: '', description: '', image: '' });
  };

  return (
    <div className="container py-12 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Seller Dashboard</h2>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={18} /> {showAddForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-4 bg-accent-primary rounded-full bg-opacity-20 text-accent-primary">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-secondary text-sm">Total Revenue</p>
            <p className="text-2xl font-bold">₹12,450</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-4 bg-accent-warning rounded-full bg-opacity-20 text-accent-warning">
            <Package size={24} />
          </div>
          <div>
            <p className="text-secondary text-sm">Active Listings</p>
            <p className="text-2xl font-bold">{sellerProducts.length}</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4">
          <div className="p-4 bg-accent-success rounded-full bg-opacity-20 text-accent-success">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-secondary text-sm">Total Orders</p>
            <p className="text-2xl font-bold">48</p>
          </div>
        </div>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="glass-panel p-6 mb-8 animate-fade-in">
          <h3 className="text-xl font-bold mb-4">Add New Product</h3>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="input-group">
              <label className="input-label">Product Name</label>
              <input type="text" required className="input-field" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Price (₹)</label>
              <input type="number" step="0.01" required className="input-field" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Category</label>
              <input type="text" required className="input-field" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} />
            </div>
            <div className="input-group">
              <label className="input-label">Product Image</label>
              <input type="file" accept="image/*" required className="input-field" onChange={handleImageUpload} />
              {newProduct.image && (
                <img src={newProduct.image} alt="Preview" className="mt-2 h-20 w-20 object-cover rounded border border-white/10" />
              )}
            </div>
            <div className="input-group md:col-span-2">
              <label className="input-label">Description</label>
              <textarea required className="input-field" rows="3" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}></textarea>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="btn btn-primary">Save Product</button>
            </div>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className="glass-panel p-6">
        <h3 className="text-xl font-bold mb-4">My Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 px-4 font-semibold text-secondary">Product</th>
                <th className="py-3 px-4 font-semibold text-secondary">Category</th>
                <th className="py-3 px-4 font-semibold text-secondary">Price</th>
                <th className="py-3 px-4 font-semibold text-secondary text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sellerProducts.map(product => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />
                    <span className="font-medium">{product.name}</span>
                  </td>
                  <td className="py-3 px-4"><span className="badge badge-primary">{product.category}</span></td>
                  <td className="py-3 px-4 font-semibold">₹{product.price.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="btn btn-secondary text-sm p-2 mr-2"><Edit size={16} /></button>
                    <button className="btn btn-danger text-sm p-2" onClick={() => deleteProduct(product.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {sellerProducts.length === 0 && (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-secondary">No products listed yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
