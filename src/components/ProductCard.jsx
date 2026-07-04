import React from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // If user is not buyer, we still render but without wishlist interaction
  const isSaved = user?.role === 'buyer' ? isInWishlist(product.id) : false;

  return (
    <div className="card relative group">
      {user?.role === 'buyer' && (
        <button 
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md z-10 transition-all ${isSaved ? 'bg-red-500/20 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-black/20 text-white hover:bg-black/40'}`}
        >
          <Heart size={18} fill={isSaved ? "currentColor" : "none"} className={isSaved ? "animate-pulse" : ""} />
        </button>
      )}
      <div className="overflow-hidden h-[200px]">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-4 flex flex-col gap-2 relative z-20 bg-[var(--bg-card)]">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <span className="badge badge-primary">{product.category}</span>
        </div>
        
        {/* Ratings */}
        {product.rating && (
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <Star size={14} className="text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]" fill="currentColor" />
            <span className="font-bold text-white">{product.rating}</span>
            <span>({product.reviews} reviews)</span>
          </div>
        )}

        <p className="text-sm text-secondary line-clamp-2 mt-1">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-success">₹{product.price.toFixed(2)}</span>
          
          {user?.role === 'buyer' && (
            <button 
              className="btn btn-primary"
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={16} /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
