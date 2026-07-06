# Threadly — MERN Stack Clothing E-Commerce App

A simple full-stack e-commerce application built with **MongoDB, Express, React (Vite), and Node.js**, made for a cloud computing lab exercise.

## Features
- User registration & login (JWT authentication, password hashing with bcrypt)
- Product catalog with category filter (Men / Women / Kids / Accessories) and keyword search
- Product detail page with size & quantity selection
- Shopping cart (persisted in browser localStorage)
- Checkout with shipping address form and order placement
- Order history for logged-in users
- Simple admin-only "Add Product" page (protected route)
- Sample data seed script (8 clothing products + 1 admin account)

## Tech Stack
- **Frontend:** React 18, React Router v6, Axios, Vite
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Auth:** JWT + bcryptjs

## Project Structure
```
ecommerce-mern/
├── backend/
│   ├── config/db.js
│   ├── models/        (User, Product, Order)
│   ├── controllers/    (auth, product, order logic)
│   ├── middleware/auth.js   (JWT protect + admin check)
│   ├── routes/          (authRoutes, productRoutes, orderRoutes)
│   ├── seed/seedProducts.js
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/    (AuthContext, CartContext)
        ├── components/ (Navbar, ProductCard, PrivateRoute)
        └── pages/      (Home, ProductDetail, Cart, Login, Register, Checkout, Orders, AdminAddProduct)
```

## Prerequisites
- Node.js (v18+) and npm
- MongoDB — either:
  - Local install (`mongodb://localhost:27017/mern-ecommerce`), or
  - A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (recommended for a cloud lab)

## Setup & Run Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env and set MONGO_URI, JWT_SECRET, PORT
npm run seed     # inserts sample products + admin user
npm run dev      # starts server on http://localhost:5000
```

Seeded admin login: `admin@example.com` / `admin123`

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev      # starts app on http://localhost:3000
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so both must be running together during development.

### 3. Try it out
1. Visit `http://localhost:3000`
2. Browse products, filter by category, add items to your cart
3. Register a new account (or log in as admin)
4. Checkout with a shipping address to place an order
5. View it under "My Orders"
6. Log in as admin to add new products via "Add Product" in the navbar

## API Endpoints (for reference)
| Method | Route                  | Access        | Description               |
|--------|-------------------------|---------------|----------------------------|
| POST   | /api/auth/register       | Public        | Register new user          |
| POST   | /api/auth/login          | Public        | Login, returns JWT         |
| GET    | /api/auth/profile        | Private       | Get logged-in user profile |
| GET    | /api/products             | Public        | List products (filters: `?category=`, `?keyword=`) |
| GET    | /api/products/:id         | Public        | Get single product         |
| POST   | /api/products             | Admin only    | Create product             |
| DELETE | /api/products/:id         | Admin only    | Delete product              |
| POST   | /api/orders                | Private       | Place an order              |
| GET    | /api/orders/myorders       | Private       | Get logged-in user's orders |
| GET    | /api/orders/:id            | Private       | Get single order            |

## Deploying to the Cloud (lab suggestions)
Since this is for a cloud computing exercise, a few common approaches:
- **Database:** MongoDB Atlas (free tier) — update `MONGO_URI` in backend `.env`.
- **Backend:** Deploy the `backend/` folder to a VM (EC2/GCP Compute Engine/Azure VM) or a PaaS (Render, Railway). Run `npm install && npm start`, and open the chosen port in the security group/firewall.
- **Frontend:** Run `npm run build` inside `frontend/` to produce a static `dist/` folder, then serve it via Nginx on the same VM, or deploy it separately to S3+CloudFront / Netlify / Vercel. Update the API base URL (or Nginx reverse proxy rules) to point at your backend's public address.
- **Containers (optional):** Each service (`backend`, `frontend`, `mongo`) can be containerized with Docker and orchestrated via `docker-compose` or Kubernetes if your lab wants a container-based deployment.

## Notes
- This is intentionally kept simple (no payment gateway integration — checkout supports "Cash on Delivery" or a demo card option that doesn't process real payments).
- Passwords are hashed with bcrypt; never stored in plaintext.
- `JWT_SECRET` in `.env.example` is a placeholder — always use a strong random secret in real deployments.
