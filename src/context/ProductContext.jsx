import React, { createContext, useState, useContext } from 'react';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

const initialProducts = [
  {
    id: 1,
    name: 'Wireless Noise-Canceling Headphones',
    price: 299.99,
    category: 'Electronics',
    sellerId: 3,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    rating: 4.8,
    reviews: 245
  },
  {
    id: 2,
    name: 'Minimalist Smartwatch',
    price: 199.50,
    category: 'Electronics',
    sellerId: 3,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    description: 'Sleek smartwatch with fitness tracking, heart rate monitoring, and smartphone notifications.',
    rating: 4.5,
    reviews: 128
  },
  {
    id: 3,
    name: 'Ergonomic Office Chair',
    price: 450.00,
    category: 'Furniture',
    sellerId: 4,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=600',
    description: 'Comfortable ergonomic chair designed for long hours of work with lumbar support.',
    rating: 4.9,
    reviews: 89
  },
  {
    id: 4,
    name: 'Mechanical Gaming Keyboard',
    price: 129.99,
    category: 'Electronics',
    sellerId: 3,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600',
    description: 'Customizable RGB mechanical keyboard with tactile switches for satisfying feedback.',
    rating: 4.7,
    reviews: 312
  },
  {
    id: 5,
    name: 'Premium Leather Backpack',
    price: 159.00,
    category: 'Fashion',
    sellerId: 4,
    image: 'https://images.unsplash.com/photo-1547949003-9791a08ad6fc?auto=format&fit=crop&q=80&w=600',
    description: 'Handcrafted genuine leather backpack perfect for daily commute or travel.',
    rating: 4.6,
    reviews: 142
  },
  {
    id: 6,
    name: 'Artisan Ceramic Coffee Mug',
    price: 24.50,
    category: 'Home & Kitchen',
    sellerId: 3,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=600',
    description: 'Beautifully glazed handmade ceramic mug, uniquely crafted by local artisans.',
    rating: 4.9,
    reviews: 56
  },
  {
    id: 7,
    name: 'Vintage Film Camera',
    price: 350.00,
    category: 'Photography',
    sellerId: 4,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
    description: 'Restored classic 35mm film camera for authentic analog photography experiences.',
    rating: 4.7,
    reviews: 21
  },
  {
    id: 8,
    name: 'Modern Geometric Plant Pot',
    price: 35.00,
    category: 'Home Decor',
    sellerId: 3,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=600',
    description: 'Minimalist concrete planter with geometric design for your favorite indoor plants.',
    rating: 4.4,
    reviews: 84
  },

];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
