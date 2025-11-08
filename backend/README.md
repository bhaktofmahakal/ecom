# E-Commerce Cart API

A production-grade REST API for an e-commerce shopping cart built with Express.js, TypeScript, and SQLite.

## Features

- ✅ Product catalog management
- ✅ Shopping cart operations (add, update, remove items)
- ✅ Checkout with automatic tax and shipping calculation
- ✅ Receipt generation and tracking
- ✅ Full input validation and error handling
- ✅ Type-safe implementation with TypeScript
- ✅ Comprehensive unit tests
- ✅ Clean architecture with service layer separation
- ✅ CORS enabled for frontend integration

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite 3
- **Testing**: Jest with supertest
- **Code Quality**: ESLint, Prettier, TypeScript strict mode

## Prerequisites

- Node.js 18 or higher
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

## Configuration

Edit `.env` file to customize:

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=./data/ecom.db
API_BASE_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:3000
```

## Running

### Development

```bash
npm run dev
```

Server starts on `http://localhost:5000`

### Production Build

```bash
npm run build
npm start
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test:watch

# Generate coverage report
npm test:coverage
```

## Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Products

#### Get All Products
```
GET /api/products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "p_1",
      "name": "Organic Apples",
      "description": "Fresh, crispy organic apples",
      "price": 120,
      "currency": "INR",
      "image": "https://...",
      "stock": 50
    }
  ],
  "timestamp": "2025-11-08T12:00:00Z"
}
```

#### Get Product by ID
```
GET /api/products/:id
```

### Cart

#### Get Cart
```
GET /api/cart
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "c_1",
        "productId": "p_1",
        "name": "Organic Apples",
        "price": 120,
        "qty": 2,
        "lineTotal": 240
      }
    ],
    "subtotal": 240,
    "tax": 24,
    "shipping": 30,
    "total": 294
  },
  "timestamp": "2025-11-08T12:00:00Z"
}
```

#### Add to Cart
```
POST /api/cart
```

**Request Body:**
```json
{
  "productId": "p_1",
  "qty": 2
}
```

**Response:** Updated cart object

#### Update Cart Item
```
PUT /api/cart/:cartItemId
```

**Request Body:**
```json
{
  "qty": 3
}
```

**Response:** Updated cart object

#### Remove from Cart
```
DELETE /api/cart/:cartItemId
```

**Response:** Updated cart object

### Checkout

#### Process Checkout
```
POST /api/checkout
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "items": [
    {
      "id": "c_1",
      "productId": "p_1",
      "name": "Organic Apples",
      "price": 120,
      "qty": 2
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "receiptId": "r_12345",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "items": [...],
    "subtotal": 240,
    "tax": 24,
    "shipping": 30,
    "total": 294,
    "timestamp": "2025-11-08T12:00:00Z",
    "itemsCount": 1
  },
  "timestamp": "2025-11-08T12:00:00Z"
}
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400,
  "timestamp": "2025-11-08T12:00:00Z"
}
```

### Common HTTP Status Codes
- `200`: Success
- `201`: Resource created
- `400`: Bad request (validation error)
- `404`: Resource not found
- `500`: Server error

## Database Schema

### Products Table
```sql
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL CHECK (price > 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  image TEXT,
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  price REAL NOT NULL,
  qty INTEGER NOT NULL CHECK (qty > 0),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### Receipts Table
```sql
CREATE TABLE receipts (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  subtotal REAL NOT NULL,
  tax REAL NOT NULL,
  shipping REAL NOT NULL,
  total REAL NOT NULL,
  items_count INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Architecture

```
src/
├── server.ts              # Express app configuration
├── database.ts            # Database initialization and management
├── types.ts               # TypeScript type definitions
├── validators.ts          # Input validation logic
├── routes/
│   ├── products.ts        # Product endpoints
│   ├── cart.ts            # Cart endpoints
│   └── checkout.ts        # Checkout endpoints
└── services/
    ├── productService.ts  # Product business logic
    ├── cartService.ts     # Cart business logic
    └── checkoutService.ts # Checkout business logic
```

## Best Practices

- **Type Safety**: Strict TypeScript mode enabled
- **Validation**: All inputs validated with Joi schemas
- **Error Handling**: Try-catch blocks with proper error messages
- **Database**: Transaction-like operations, foreign keys enforced
- **Security**: Input sanitization, CORS configuration
- **Testing**: Unit tests for critical business logic
- **Documentation**: JSDoc comments on endpoints
- **Code Quality**: ESLint and Prettier formatting

## Example curl Commands

```bash
# Get all products
curl http://localhost:5000/api/products

# Add item to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"p_1","qty":2}'

# Get current cart
curl http://localhost:5000/api/cart

# Checkout
curl -X POST http://localhost:5000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "items":[{"id":"c_1","productId":"p_1","name":"Apples","price":120,"qty":2}]
  }'
```

## Postman Collection

Import the following into Postman:

```json
{
  "info": {
    "name": "E-Commerce Cart API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get Products",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/products"
      }
    },
    {
      "name": "Get Cart",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/cart"
      }
    },
    {
      "name": "Add to Cart",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/cart",
        "body": {
          "mode": "raw",
          "raw": "{\"productId\":\"p_1\",\"qty\":2}"
        }
      }
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000"
    }
  ]
}
```

## License

MIT