import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../database.js';
import { Receipt, CartItem } from '../types.js';
import { CartService } from './cartService.js';

export class CheckoutService {
  static async processCheckout(
    name: string,
    email: string,
    items: CartItem[]
  ): Promise<Receipt> {
    if (!items || items.length === 0) {
      throw new Error('Cart is empty');
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = Math.round(subtotal * CartService.getTaxRate());
    const shipping = CartService.getShippingCost();
    const total = subtotal + tax + shipping;

    const receiptId = uuidv4();
    const timestamp = new Date().toISOString();

    // Save receipt to database
    await this.saveReceipt(receiptId, name, email, subtotal, tax, shipping, total, items.length);

    // Transform cart items to receipt items
    const receiptItems = items.map((item) => ({
      ...item,
      lineTotal: item.price * item.qty,
    }));

    return {
      receiptId,
      customerName: name,
      customerEmail: email,
      items: receiptItems,
      subtotal,
      tax,
      shipping,
      total,
      timestamp,
      itemsCount: items.length,
    };
  }

  private static saveReceipt(
    receiptId: string,
    customerName: string,
    customerEmail: string,
    subtotal: number,
    tax: number,
    shipping: number,
    total: number,
    itemsCount: number
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      db.run(
        `INSERT INTO receipts (id, customer_name, customer_email, subtotal, tax, shipping, total, items_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [receiptId, customerName, customerEmail, subtotal, tax, shipping, total, itemsCount],
        function (err) {
          if (err) {
            reject(new Error(`Failed to save receipt: ${err.message}`));
          } else {
            resolve();
          }
        }
      );
    });
  }

  static getReceiptById(receiptId: string): Promise<Receipt | null> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      db.get(
        `SELECT id as receiptId, customer_name as customerName, customer_email as customerEmail,
        subtotal, tax, shipping, total, items_count as itemsCount, created_at as timestamp
       FROM receipts WHERE id = ?`,
        [receiptId],
        (err, row) => {
          if (err) {
            reject(new Error(`Failed to fetch receipt: ${err.message}`));
          } else {
            resolve((row as Partial<Receipt>) || null);
          }
        }
      );
    });
  }

  static getAllReceipts(): Promise<Array<Omit<Receipt, 'items'>>> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();

      db.all(
        `SELECT id as receiptId, customer_name as customerName, customer_email as customerEmail,
        subtotal, tax, shipping, total, items_count as itemsCount, created_at as timestamp
       FROM receipts ORDER BY created_at DESC`,
        (err, rows) => {
          if (err) {
            reject(new Error(`Failed to fetch receipts: ${err.message}`));
          } else {
            resolve((rows || []) as Array<Omit<Receipt, 'items'>>);
          }
        }
      );
    });
  }
}