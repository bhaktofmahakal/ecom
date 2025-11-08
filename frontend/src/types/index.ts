// Product types
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  image?: string;
  stock: number;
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

// Cart state
export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

// Receipt types
export interface Receipt {
  receiptId: string;
  customerName: string;
  customerEmail: string;
  items: Array<CartItem & { lineTotal: number }>;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  timestamp: string;
  itemsCount: number;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// Context types
export interface CartContextType {
  cart: Cart;
  loading: boolean;
  error: string | null;
  addItem: (productId: string, product: Product, qty: number) => Promise<void>;
  updateItemQty: (cartItemId: string, qty: number) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  clearCart: () => void;
  fetchCart: () => Promise<void>;
}