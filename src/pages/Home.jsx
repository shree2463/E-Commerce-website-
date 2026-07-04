import React, { useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { Sparkles, TrendingUp } from 'lucide-react';

const Home = () => {
  const { products } = useProducts();

  // Simple recommendation logic: Randomize products and take top 2
  const recommendedProducts = useMemo(() => {
    return [...products].sort(() => 0.5 - Math.random()).slice(0, 2);
  }, [products]);

  return (
    <div className="container py-12 animate-fade-in">
      {/* Hero Section */}
      <div className="glass-panel p-8 mb-12 text-center" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(16,185,129,0.1))' }}>
        <h1 className="text-4xl font-bold mb-4">Discover the Best Products</h1>
        <p className="text-secondary mb-6 max-w-2xl mx-auto">
          NexMart is your premium multi-vendor marketplace. Shop from verified sellers and get the best deals on top-quality items.
        </p>
      </div>

      {/* Recommendation System Section */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="text-accent-warning" />
          <h2 className="text-2xl font-bold">Recommended For You</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedProducts.map(product => (
            <ProductCard key={`rec-${product.id}`} product={product} />
          ))}
        </div>
      </div>

      {/* All Products */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-accent-primary" />
          <h2 className="text-2xl font-bold">Trending Products</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
