import React from 'react';
import { Link } from 'react-router-dom';
import { Receipt } from '../types/index.js';

interface ReceiptModalProps {
  receipt: Receipt;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ receipt }) => {
  const formattedDate = new Date(receipt.timestamp).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* Success Animation */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Receipt Card */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 px-8 py-6 text-white text-center">
            <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-green-100">Thank you for your purchase</p>
          </div>

          {/* Receipt Content */}
          <div className="px-8 py-8">
            {/* Receipt ID and Timestamp */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Receipt Number</p>
                  <p className="text-2xl font-bold text-gray-900 font-mono">{receipt.receiptId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                  <p className="text-lg font-semibold text-gray-900">{formattedDate}</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
              <div className="space-y-3">
                {receipt.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center pb-3 border-b border-gray-100">
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        Qty: <span className="font-semibold">{item.qty}</span> × ₹
                        {item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-lg font-semibold text-gray-900">
                      ₹{(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>₹{receipt.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span>₹{receipt.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>₹{receipt.shipping.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="mb-8">
              <div className="flex justify-between items-baseline">
                <span className="text-lg font-semibold text-gray-900">Total Amount Paid</span>
                <span className="text-4xl font-bold text-green-600">₹{receipt.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => window.print()}
                className="w-full bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition"
              >
                🖨️ Print Receipt
              </button>
              <Link
                to="/"
                className="w-full block text-center bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-4 text-center text-sm text-gray-600">
            <p>A confirmation email has been sent to your registered email address.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;