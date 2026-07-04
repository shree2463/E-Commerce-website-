import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="container py-20 text-center animate-fade-in">
        <Heart size={64} className="text-secondary mx-auto mb-6 opacity-50" />
        <h2 className="text-3xl font-bold mb-4">Your Wishlist is Empty</h2>
        <p className="text-secondary mb-8">Save items you like by clicking the heart icon on products.</p>
        <Link to="/" className="btn btn-primary">Discover Products</Link>
      </div>
    );
  }

  return (
    <div className="container py-12 animate-fade-in">
      <div className="flex items-center gap-2 mb-8">
        <Heart className="text-accent-danger" fill="currentColor" />
        <h2 className="text-3xl font-bold">Your Saved Items</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
