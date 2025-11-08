import React, { useState } from 'react';
import { CartItem } from '../types/index.js';
import { useCart } from '../context/CartContext.js';

interface CartItemCardProps {
  item: CartItem;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item }) => {
  const { updateItemQty, removeItem } = useCart();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleQtyChange = async (newQty: number): Promise<void> => {
    if (newQty < 1) return;

    setIsUpdating(true);
    try {
      await updateItemQty(item.id, newQty);
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async (): Promise<void> => {
    if (!window.confirm('Remove this item from cart?')) return;

    setIsUpdating(true);
    try {
      await removeItem(item.id);
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const lineTotal = (item.price * item.qty).toFixed(2);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Item Info */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
          <p className="text-gray-600 text-sm mb-2">Price: ₹{item.price.toFixed(2)}</p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => handleQtyChange(item.qty - 1)}
              disabled={isUpdating || item.qty === 1}
              className="px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              −
            </button>
            <span className="px-4 py-2 text-center font-semibold text-gray-900 min-w-[50px]">
              {item.qty}
            </span>
            <button
              onClick={() => handleQtyChange(item.qty + 1)}
              disabled={isUpdating}
              className="px-3 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>

          {/* Line Total */}
          <div className="text-right min-w-[100px]">
            <p className="text-xl font-bold text-blue-600">₹{lineTotal}</p>
          </div>

          {/* Remove Button */}
          <button
            onClick={handleRemove}
            disabled={isUpdating}
            className="ml-3 p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            title="Remove from cart"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;