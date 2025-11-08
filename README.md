# E-Store — Full-Stack E-Commerce Shopping Cart

A production-grade, full-stack e-commerce shopping cart application built with modern best practices. Browse organic products, manage your cart, and complete checkout with order confirmation.

## 🎯 Features

- ✅ Product catalog with images, pricing, and stock management
- ✅ Shopping cart with add/remove/update quantity operations
- ✅ Real-time cart totals (subtotal, tax, shipping)
- ✅ Secure checkout with customer details validation
- ✅ Order receipt generation with transaction ID
- ✅ Persistent database with SQLite
- ✅ Type-safe backend with Express.js and TypeScript
- ✅ Modern responsive frontend with React + Tailwind CSS
- ✅ Comprehensive input validation and error handling
- ✅ Clean architecture with service layer separation
- ✅ CORS enabled for seamless frontend-backend integration

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, React Router |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database** | SQLite 3 |
| **Testing** | Jest (Backend), Vitest (Frontend), Playwright (E2E) |
| **Package Manager** | npm |
| **Code Quality** | ESLint, Prettier, TypeScript strict mode |

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git

### Installation & Setup

#### 1. Clone the repository

```bash
cd /path/to/repo
```

#### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend starts on: **http://localhost:5000**

#### 3. Frontend Setup (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend starts on: **http://localhost:3000**

#### 4. Open in Browser

Navigate to: **http://localhost:3000**

## 🐳 Docker Deployment (Optional)

### Using Docker Compose

```bash
docker-compose up --build
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Database**: SQLite (persisted in container volume)

## 📱 Application Walkthrough

### 1. **Browse Products**
   - View all available products with images, descriptions, prices, and stock info
   - Responsive grid layout — adjusts to mobile, tablet, and desktop screens

### 2. **Add to Cart**
   - Use quantity selector to choose desired amount
   - Click "Add to Cart" button
   - Cart badge updates in real-time

### 3. **View Cart**
   - Click cart icon to view all items
   - Adjust quantities with +/− buttons
   - Remove items as needed
   - See calculated subtotal, tax (10%), and shipping (₹30)

### 4. **Checkout**
   - Click "Proceed to Checkout"
   - Enter full name and email address
   - Review order summary
   - Click "Place Order"

### 5. **Order Confirmation**
   - Receipt displays with unique transaction ID
   - Shows order items, quantities, and final total
   - Print receipt option available
   - Confirmation email message shown

## 🔌 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Products
- `GET /api/products` — Get all products
- `GET /api/products/:id` — Get product by ID

### Cart
- `GET /api/cart` — Get current cart with totals
- `POST /api/cart` — Add item to cart
- `PUT /api/cart/:cartItemId` — Update quantity
- `DELETE /api/cart/:cartItemId` — Remove item

### Checkout
- `POST /api/checkout` — Process checkout and generate receipt

### Example cURL Commands

```bash
# Get all products
curl http://localhost:5000/api/products

# Get current cart
curl http://localhost:5000/api/cart

# Add item to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"p_1","qty":2}'

# Update cart item quantity
curl -X PUT http://localhost:5000/api/cart/c_1 \
  -H "Content-Type: application/json" \
  -d '{"qty":3}'

# Remove from cart
curl -X DELETE http://localhost:5000/api/cart/c_1

# Checkout
curl -X POST http://localhost:5000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Jane Smith",
    "email":"jane@example.com",
    "items":[{"id":"c_1","productId":"p_1","name":"Apples","price":120,"qty":2}]
  }'
```

## 📊 Data Models

### Product
```typescript
{
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  image?: string;
  stock?: number;
}
```

### CartItem
```typescript
{
  id: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
}
```

### Receipt
```typescript
{
  receiptId: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  timestamp: string;
}
```

## 🧪 Testing

### Backend Unit Tests

```bash
cd backend

# Run all tests
npm test

# Run in watch mode
npm test:watch

# Generate coverage report
npm test:coverage
```

### Frontend Development

```bash
cd frontend

# Run dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
ecom/
├── backend/
│   ├── src/
│   │   ├── server.ts              # Express app setup
│   │   ├── database.ts            # SQLite initialization
│   │   ├── types.ts               # Type definitions
│   │   ├── validators.ts          # Input validation (Joi)
│   │   ├── routes/
│   │   │   ├── products.ts
│   │   │   ├── cart.ts
│   │   │   └── checkout.ts
│   │   └── services/
│   │       ├── productService.ts
│   │       ├── cartService.ts
│   │       └── checkoutService.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── pages/
│   │   │   ├── Products.tsx
│   │   │   ├── Cart.tsx
│   │   │   └── Checkout.tsx
│   │   ├── components/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── CartItemCard.tsx
│   │   │   ├── CheckoutForm.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── CartSummary.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── ReceiptModal.tsx
│   │   ├── context/
│   │   │   └── CartContext.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   └── types/
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── README.md
│
├── docker-compose.yml
└── README.md (this file)
```

## 🔐 Key Design Decisions

### 1. **No External State Management**
   - Uses React Context API + custom hooks instead of Redux/Zustand
   - Lightweight, reduces bundle size, easier to reason about

### 2. **Type Safety**
   - Full TypeScript strict mode enabled across stack
   - Prevents runtime errors, improves IDE autocomplete

### 3. **Validation Layer**
   - Joi schemas on backend for all user inputs
   - Frontend form validation with error messages
   - Double validation ensures data integrity

### 4. **Database Transformation**
   - Database uses snake_case (SQL convention)
   - API contracts use camelCase (JavaScript convention)
   - Explicit field mapping ensures consistency

### 5. **Service Layer Architecture**
   - Separates business logic from HTTP handlers
   - Easier to test, reuse, and maintain
   - Clear dependency flow

### 6. **CORS Configuration**
   - Enabled for local development (localhost:3000 ↔ localhost:5000)
   - Can be restricted in production

## 🐛 Debugging Tips

### Backend Logs

Check `backend/server.log` for startup messages and request traces.

### Frontend Console

Browser DevTools → Console tab shows:
- API request/response logs
- Cart state changes
- Validation errors

### Database Inspection

SQLite database located at `backend/data/ecom.db`. Use any SQLite client:

```bash
sqlite3 backend/data/ecom.db
```

Common queries:
```sql
SELECT * FROM products;
SELECT * FROM cart_items;
SELECT * FROM receipts;
```

## 📋 Code Quality

```bash
# Backend
cd backend
npm run lint          # Run ESLint
npm run format        # Format with Prettier
npm run build         # TypeScript compilation check

# Frontend
cd frontend
npm run lint          # Run ESLint
npm run format        # Format with Prettier
```

## 🚀 Deployment

### Frontend Deployment (Vercel)

```bash
cd frontend
npm run build
# Deploy 'dist' folder to Vercel
```

### Backend Deployment (Railway/Render)

```bash
cd backend
npm run build
npm start
```

Set environment variables:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=./data/ecom.db
FRONTEND_URL=https://your-frontend-domain.com
```

## 📝 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=./data/ecom.db
API_BASE_URL=http://localhost:5000/api
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author Notes

This project demonstrates production-grade full-stack development practices:
- Clean separation of concerns
- Type safety with TypeScript
- Comprehensive error handling
- Database persistence with proper schema design
- Modern React patterns (hooks, context)
- Responsive CSS with Tailwind
- Clear documentation and developer experience

---

**Ready to use.** Just run `npm install` in both directories and start coding!