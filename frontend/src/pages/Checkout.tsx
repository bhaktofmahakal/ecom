import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext.js';
import { apiClient } from '../services/api.js';
import { Receipt } from '../types/index.js';
import CheckoutForm from '../components/CheckoutForm.js';
import ReceiptModal from '../components/ReceiptModal.js';
import ErrorMessage from '../components/ErrorMessage.js';
import Loader from '../components/Loader.js';

const Checkout: React.FC = () => {
  const { cart, loading, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const handleCheckout = async (name: string, email: string): Promise<void> => {
    setIsProcessing(true);
    setError(null);

    try {
      if (cart.items.length === 0) {
        throw new Error('Cart is empty');
      }

      const checkoutReceipt = await apiClient.checkout(name, email, cart.items);
      setReceipt(checkoutReceipt);
      clearCart();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Checkout failed';
      setError(errorMessage);
      console.error('Checkout error:', errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return <Loader message="Preparing checkout..." />;
  }

  if (receipt) {
    return <ReceiptModal receipt={receipt} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          {error && <ErrorMessage message={error} />}

          <div className="bg-white rounded-lg shadow-md p-6">
            {cart.items.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
                <a
                  href="/"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Continue Shopping
                </a>
              </div>
            ) : (
              <CheckoutForm onSubmit={handleCheckout} isLoading={isProcessing} />
            )}
          </div>
        </div>

        {/* Order Summary */}
        {cart.items.length > 0 && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-700">
                    <span>
                      {item.name} x {item.qty}
                    </span>
                    <span className="font-medium">₹{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>₹{cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span>₹{cart.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>₹{cart.shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-4 pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-blue-600">₹{cart.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;