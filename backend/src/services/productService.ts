import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../database.js';
import { Product } from '../types.js';

export class ProductService {
  static getAll(): Promise<Product[]> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all('SELECT * FROM products ORDER BY created_at DESC', (err, rows) => {
        if (err) {
          reject(new Error(`Failed to fetch products: ${err.message}`));
        } else {
          resolve((rows || []) as Product[]);
        }
      });
    });
  }

  static getById(id: string): Promise<Product | null> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) {
          reject(new Error(`Failed to fetch product: ${err.message}`));
        } else {
          resolve((row as Product) || null);
        }
      });
    });
  }

  static seed(): Promise<void> {
    return new Promise(async (resolve, reject) => {
      try {
        const existing = await this.getAll();
        if (existing.length > 0) {
          resolve();
          return;
        }

        const db = getDatabase();
        const products: Product[] = [
          {
            id: 'p_1',
            name: 'Organic Apples',
            description: 'Fresh, crispy organic apples sourced from local orchards',
            price: 120.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=1',
            stock: 50,
          },
          {
            id: 'p_2',
            name: 'Greek Yogurt',
            description: 'Creamy Greek yogurt with live cultures',
            price: 180.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=2',
            stock: 35,
          },
          {
            id: 'p_3',
            name: 'Whole Wheat Bread',
            description: 'Artisan whole wheat bread, freshly baked daily',
            price: 80.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=3',
            stock: 45,
          },
          {
            id: 'p_4',
            name: 'Farm Fresh Eggs',
            description: 'Free-range eggs from happy chickens',
            price: 150.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=4',
            stock: 60,
          },
          {
            id: 'p_5',
            name: 'Almond Butter',
            description: 'Creamy natural almond butter with no added sugar',
            price: 320.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=5',
            stock: 25,
          },
          {
            id: 'p_6',
            name: 'Honey',
            description: 'Pure, unfiltered raw honey from local beekeepers',
            price: 250.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=6',
            stock: 30,
          },
          {
            id: 'p_7',
            name: 'Dark Chocolate',
            description: '70% dark chocolate - premium quality',
            price: 200.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=7',
            stock: 40,
          },
          {
            id: 'p_8',
            name: 'Mixed Nuts',
            description: 'Assorted mixed nuts - almonds, cashews, walnuts',
            price: 450.0,
            currency: 'INR',
            image:
              'https://picsum.photos/500/500?random=8',
            stock: 20,
          },
        ];

        db.serialize(() => {
          const stmt = db.prepare(
            `INSERT INTO products (id, name, description, price, currency, image, stock)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
          );

          products.forEach((product) => {
            stmt.run(
              product.id,
              product.name,
              product.description,
              product.price,
              product.currency,
              product.image,
              product.stock
            );
          });

          stmt.finalize((err) => {
            if (err) {
              reject(new Error(`Failed to seed products: ${err.message}`));
            } else {
              resolve();
            }
          });
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  static decrementStock(productId: string, qty: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run(
        'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
        [qty, productId, qty],
        function (err) {
          if (err) {
            reject(new Error(`Failed to update stock: ${err.message}`));
          } else if (this.changes === 0) {
            reject(new Error('Insufficient stock or product not found'));
          } else {
            resolve();
          }
        }
      );
    });
  }

  static incrementStock(productId: string, qty: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run(
        'UPDATE products SET stock = stock + ? WHERE id = ?',
        [qty, productId],
        function (err) {
          if (err) {
            reject(new Error(`Failed to update stock: ${err.message}`));
          } else {
            resolve();
          }
        }
      );
    });
  }
}