import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Cart, CartItem, CartContextType, Product } from '../types/index.js';
import { apiClient } from '../services/api.js';

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialCart: Cart = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0,
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart>(initialCart);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const updatedCart = await apiClient.getCart();
      setCart(updatedCart);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch cart';
      setError(errorMessage);
      console.error('Failed to fetch cart:', errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const addItem = useCallback(
    async (productId: string, product: Product, qty: number): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const updatedCart = await apiClient.addToCart(productId, qty);
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to add item to cart';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const updateItemQty = useCallback(
    async (cartItemId: string, qty: number): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const updatedCart = await apiClient.updateCartItem(cartItemId, qty);
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to update item';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const removeItem = useCallback(
    async (cartItemId: string): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        const updatedCart = await apiClient.removeFromCart(cartItemId);
        setCart(updatedCart);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to remove item';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const clearCart = useCallback((): void => {
    setCart(initialCart);
  }, []);

  const value: CartContextType = {
    cart,
    loading,
    error,
    addItem,
    updateItemQty,
    removeItem,
    clearCart,
    fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};