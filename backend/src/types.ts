// Product types
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  image?: string;
  stock: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateProductPayload {
  name: string;
  description?: string;
  price: number;
  currency?: string;
  image?: string;
  stock?: number;
}

// Cart item types
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  lineTotal?: number;
}

export interface AddToCartPayload {
  productId: string;
  qty: number;
}

export interface UpdateCartItemPayload {
  qty: number;
}

// Cart state
export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

// Receipt types
export interface ReceiptItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export interface Receipt {
  receiptId: string;
  customerName: string;
  customerEmail: string;
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  timestamp: string;
  itemsCount: number;
}

export interface CheckoutPayload {
  name: string;
  email: string;
  items: CartItem[];
}

// Error response
export interface ErrorResponse {
  success: false;
  error: string;
  statusCode: number;
  timestamp: string;
}

// Success response
export interface SuccessResponse<T> {
  success: true;
  data: T;
  timestamp: string;
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;