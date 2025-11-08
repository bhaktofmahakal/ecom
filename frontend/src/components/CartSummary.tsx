import React from 'react';
import { Link } from 'react-router-dom';
import { Cart } from '../types/index.js';

interface CartSummaryProps {
  cart: Cart;
}

const CartSummary: React.FC<CartSummaryProps> = ({ cart }) => {
  const itemCount = cart.items.reduce((count, item) => count + item.qty, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Order Summary</h2>

      {/* Item Count */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <p className="text-gray-600">
          <span className="font-semibold text-gray-900">{itemCount}</span> item
          {itemCount !== 1 ? 's' : ''} in cart
        </p>
      </div>

      {/* Pricing Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span className="font-medium">₹{cart.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Tax (10%)</span>
          <span className="font-medium">₹{cart.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Shipping</span>
          <span className="font-medium">₹{cart.shipping.toFixed(2)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-blue-600">₹{cart.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <Link
        to="/checkout"
        className="w-full block text-center bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition mb-3"
      >
        Proceed to Checkout
      </Link>

      {/* Continue Shopping */}
      <Link
        to="/"
        className="w-full block text-center bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default CartSummary;