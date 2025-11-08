import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../database.js';
import { CartItem, Cart } from '../types.js';

const TAX_RATE = 0.1; // 10%
const SHIPPING_COST = 30;

export class CartService {
  static async getCart(): Promise<Cart> {
    const items = await this.getCartItems();
    const subtotal = this.calculateSubtotal(items);
    const tax = Math.round(subtotal * TAX_RATE);
    const shipping = SHIPPING_COST;
    const total = subtotal + tax + shipping;

    return {
      items,
      subtotal,
      tax,
      shipping,
      total,
    };
  }

  private static getCartItems(): Promise<CartItem[]> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all('SELECT * FROM cart_items ORDER BY created_at ASC', (err, rows) => {
        if (err) {
          reject(new Error(`Failed to fetch cart items: ${err.message}`));
        } else {
          // Transform database rows from snake_case to camelCase
          const items = (rows || []).map((row: any) => ({
            id: row.id,
            productId: row.product_id,
            name: row.name,
            price: row.price,
            qty: row.qty,
          })) as CartItem[];
          resolve(items);
        }
      });
    });
  }

  private static calculateSubtotal(items: CartItem[]): number {
    return items.reduce((total, item) => {
      return total + item.price * item.qty;
    }, 0);
  }

  static async addItem(productId: string, name: string, price: number, qty: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      // Check if product already in cart
      db.get('SELECT id, qty FROM cart_items WHERE product_id = ?', [productId], (err, row) => {
        if (err) {
          reject(new Error(`Failed to check cart item: ${err.message}`));
          return;
        }

        if (row) {
          // Update existing item
          db.run(
            'UPDATE cart_items SET qty = qty + ?, updated_at = CURRENT_TIMESTAMP WHERE product_id = ?',
            [qty, productId],
            function (err) {
              if (err) {
                reject(new Error(`Failed to update cart item: ${err.message}`));
              } else {
                resolve();
              }
            }
          );
        } else {
          // Insert new item
          const cartItemId = uuidv4();
          db.run(
            `INSERT INTO cart_items (id, product_id, name, price, qty)
           VALUES (?, ?, ?, ?, ?)`,
            [cartItemId, productId, name, price, qty],
            function (err) {
              if (err) {
                reject(new Error(`Failed to add cart item: ${err.message}`));
              } else {
                resolve();
              }
            }
          );
        }
      });
    });
  }

  static updateItem(cartItemId: string, qty: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      if (qty <= 0) {
        reject(new Error('Quantity must be greater than 0'));
        return;
      }

      db.run(
        'UPDATE cart_items SET qty = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [qty, cartItemId],
        function (err) {
          if (err) {
            reject(new Error(`Failed to update cart item: ${err.message}`));
          } else if (this.changes === 0) {
            reject(new Error('Cart item not found'));
          } else {
            resolve();
          }
        }
      );
    });
  }

  static removeItem(cartItemId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      db.run('DELETE FROM cart_items WHERE id = ?', [cartItemId], function (err) {
        if (err) {
          reject(new Error(`Failed to remove cart item: ${err.message}`));
        } else if (this.changes === 0) {
          reject(new Error('Cart item not found'));
        } else {
          resolve();
        }
      });
    });
  }

  static clearCart(): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      db.run('DELETE FROM cart_items', function (err) {
        if (err) {
          reject(new Error(`Failed to clear cart: ${err.message}`));
        } else {
          resolve();
        }
      });
    });
  }

  static getTaxRate(): number {
    return TAX_RATE;
  }

  static getShippingCost(): number {
    return SHIPPING_COST;
  }
}