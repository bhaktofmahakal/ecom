import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface DatabaseConfig {
  filepath: string;
}

let db: sqlite3.Database | null = null;

export const initializeDatabase = (config: DatabaseConfig): Promise<void> => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(config.filepath, (err) => {
      if (err) {
        reject(new Error(`Database connection failed: ${err.message}`));
        return;
      }

      // Enable foreign keys
      db!.run('PRAGMA foreign_keys = ON', (err) => {
        if (err) {
          reject(new Error(`Failed to enable foreign keys: ${err.message}`));
          return;
        }

        createTables().then(resolve).catch(reject);
      });
    });
  });
};

const createTables = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(new Error('Database not initialized'));
      return;
    }

    db.serialize(() => {
      // Products table
      db!.run(
        `
        CREATE TABLE IF NOT EXISTS products (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT,
          price REAL NOT NULL CHECK (price > 0),
          currency TEXT NOT NULL DEFAULT 'INR',
          image TEXT,
          stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `,
        (err) => {
          if (err) {
            reject(new Error(`Failed to create products table: ${err.message}`));
          }
        }
      );

      // Cart items table
      db!.run(
        `
        CREATE TABLE IF NOT EXISTS cart_items (
          id TEXT PRIMARY KEY,
          product_id TEXT NOT NULL,
          name TEXT NOT NULL,
          price REAL NOT NULL,
          qty INTEGER NOT NULL CHECK (qty > 0),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
        )
      `,
        (err) => {
          if (err) {
            reject(new Error(`Failed to create cart_items table: ${err.message}`));
          }
        }
      );

      // Receipts table
      db!.run(
        `
        CREATE TABLE IF NOT EXISTS receipts (
          id TEXT PRIMARY KEY,
          customer_name TEXT NOT NULL,
          customer_email TEXT NOT NULL,
          subtotal REAL NOT NULL,
          tax REAL NOT NULL,
          shipping REAL NOT NULL,
          total REAL NOT NULL,
          items_count INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `,
        (err) => {
          if (err) {
            reject(new Error(`Failed to create receipts table: ${err.message}`));
            return;
          }
          resolve();
        }
      );
    });
  });
};

export const getDatabase = (): sqlite3.Database => {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
};

export const closeDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!db) {
      resolve();
      return;
    }

    db.close((err) => {
      if (err) {
        reject(new Error(`Failed to close database: ${err.message}`));
      } else {
        db = null;
        resolve();
      }
    });
  });
};