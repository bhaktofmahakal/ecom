import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api.js';
import { useCart } from '../context/CartContext.js';
import { Product } from '../types/index.js';
import ProductCard from '../components/ProductCard.js';
import Loader from '../components/Loader.js';
import ErrorMessage from '../components/ErrorMessage.js';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);
        const fetchedProducts = await apiClient.getProducts();
        setProducts(fetchedProducts);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products';
        setError(errorMessage);
        console.error('Error fetching products:', errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (product: Product, qty: number): Promise<void> => {
    try {
      await addItem(product.id, product, qty);
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  if (loading) {
    return <Loader message="Loading products..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Fresh & Organic Products</h1>
        <p className="text-gray-600">Browse our collection of premium quality items</p>
      </div>

      {error && <ErrorMessage message={error} />}

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;