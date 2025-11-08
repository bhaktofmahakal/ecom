import React, { useState } from 'react';
import { Product } from '../types/index.js';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, qty: number) => Promise<void>;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [qty, setQty] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);

  const handleAddToCart = async (): Promise<void> => {
    setIsAdding(true);
    try {
      await onAddToCart(product, qty);
      setAddSuccess(true);
      setQty(1);
      setTimeout(() => setAddSuccess(false), 2000);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Product Image */}
      <div className="relative bg-gray-200 h-48 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300">
            <span className="text-gray-500">No image</span>
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {product.currency} {product.price}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        )}

        {/* Stock Info */}
        <div className="text-xs text-gray-500 mb-4">
          {isOutOfStock ? (
            <span className="text-red-600 font-semibold">Out of stock</span>
          ) : (
            <span>{product.stock} in stock</span>
          )}
        </div>

        {/* Add to Cart Section */}
        {!isOutOfStock && (
          <div className="space-y-3">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                disabled={isAdding}
                className="px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50"
              >
                −
              </button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                disabled={isAdding}
                className="flex-1 text-center py-2 border-0 focus:ring-0"
                min="1"
                max={product.stock}
              />
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                disabled={isAdding}
                className="px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full py-2 rounded-lg font-semibold transition ${
                addSuccess
                  ? 'bg-green-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'
              }`}
            >
              {isAdding ? 'Adding...' : addSuccess ? '✓ Added' : 'Add to Cart'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;