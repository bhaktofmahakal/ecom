import axios, { AxiosInstance, AxiosError } from 'axios';
import { Product, Cart, CartItem, Receipt, ApiResponse } from '../types/index.js';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Products endpoints
  async getProducts(): Promise<Product[]> {
    try {
      const response = await this.client.get<ApiResponse<Product[]>>('/products');
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch products');
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async getProduct(id: string): Promise<Product> {
    try {
      const response = await this.client.get<ApiResponse<Product>>(`/products/${id}`);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch product');
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }

  // Cart endpoints
  async getCart(): Promise<Cart> {
    try {
      const response = await this.client.get<ApiResponse<Cart>>('/cart');
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch cart');
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw error;
    }
  }

  async addToCart(productId: string, qty: number): Promise<Cart> {
    try {
      const response = await this.client.post<ApiResponse<Cart>>('/cart', {
        productId,
        qty,
      });
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.error || 'Failed to add item to cart');
    } catch (error) {
      const message = this.extractErrorMessage(error);
      console.error('Error adding to cart:', message);
      throw new Error(message);
    }
  }

  async updateCartItem(cartItemId: string, qty: number): Promise<Cart> {
    try {
      const response = await this.client.put<ApiResponse<Cart>>(`/cart/${cartItemId}`, {
        qty,
      });
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.error || 'Failed to update cart item');
    } catch (error) {
      const message = this.extractErrorMessage(error);
      console.error('Error updating cart item:', message);
      throw new Error(message);
    }
  }

  async removeFromCart(cartItemId: string): Promise<Cart> {
    try {
      const response = await this.client.delete<ApiResponse<Cart>>(`/cart/${cartItemId}`);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.error || 'Failed to remove item from cart');
    } catch (error) {
      const message = this.extractErrorMessage(error);
      console.error('Error removing from cart:', message);
      throw new Error(message);
    }
  }

  // Checkout endpoint
  async checkout(
    name: string,
    email: string,
    items: CartItem[]
  ): Promise<Receipt> {
    try {
      const payload = {
        name,
        email,
        items,
      };
      console.log('Checkout payload:', payload);
      console.log('Items detail:', items.map((item, idx) => ({
        index: idx,
        id: item.id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        qty: item.qty,
      })));
      const response = await this.client.post<ApiResponse<Receipt>>('/checkout', payload);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(response.data.error || 'Failed to process checkout');
    } catch (error) {
      const message = this.extractErrorMessage(error);
      console.error('Error processing checkout:', message);
      throw new Error(message);
    }
  }

  // Helper method to extract error message
  private extractErrorMessage(error: unknown): string {
    if (error instanceof AxiosError) {
      const data = error.response?.data as ApiResponse<unknown>;
      if (data?.error) {
        return data.error;
      }
      return error.message || 'An error occurred';
    }
    if (error instanceof Error) {
      return error.message;
    }
    return 'An unknown error occurred';
  }
}

export const apiClient = new ApiClient();