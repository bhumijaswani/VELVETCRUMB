# 🎂 VelvetCrumb — Artisan Bakery Web App

A full-stack e-commerce web application inspired by Theobroma, built for studying **Software Project Management (SPM)** and **Software Measurement & Metrics**.

---

## 🧰 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18, React Router v6, Tailwind CSS |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB (via Mongoose ODM)        |
| Auth       | JWT (JSON Web Tokens) + bcryptjs  |
| HTTP       | Axios (with interceptors)         |
| Toasts     | react-hot-toast                   |

---

## 📁 Project Structure

```
velvetcrumb/
├── backend/
│   ├── server.js              # Express entry point
│   ├── seed.js                # Seed script (products + users)
│   ├── .env.example           # Environment variables template
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── auth.js            # Register, login, profile, password
│   │   ├── products.js        # Public product catalog
│   │   ├── cart.js            # Add/update/remove/clear
│   │   ├── orders.js          # Place/view/cancel orders
│   │   └── admin.js           # Admin CRUD + dashboard stats
│   └── middleware/
│       └── auth.js            # protect + adminOnly
└── frontend/
    ├── public/index.html
    ├── tailwind.config.js
    └── src/
        ├── App.jsx            # Routes + providers
        ├── index.css          # Global styles + Tailwind
        ├── utils/api.js       # Axios instance + interceptors
        ├── context/
        │   ├── AuthContext.jsx
        │   └── CartContext.jsx
        ├── components/
        │   └── common/
        │       ├── Navbar.jsx
        │       ├── Footer.jsx
        │       ├── ProductCard.jsx
        │       └── LoadingSpinner.jsx
        └── pages/
            ├── HomePage.jsx
            ├── MenuPage.jsx
            ├── ProductDetailPage.jsx
            ├── CartPage.jsx
            ├── CheckoutPage.jsx
            ├── OrderSuccessPage.jsx
            ├── LoginPage.jsx
            ├── RegisterPage.jsx
            ├── ProfilePage.jsx
            ├── OrdersPage.jsx
            ├── OrderDetailPage.jsx
            └── admin/
                ├── AdminLayout.jsx
                ├── AdminDashboard.jsx
                ├── AdminProducts.jsx
                ├── AdminOrders.jsx
                └── AdminUsers.jsx
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js >= 16
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Clone / Download the project

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm run dev
```

### 3. Seed the Database

```bash
cd backend
node seed.js
```
This creates:
- **Admin:** `admin@velvetcrumb.com` / `admin123`
- **Customer:** `jane@example.com` / `password123`
- **12 sample products** across all categories

### 4. Frontend Setup

```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:3000**, API proxy targets **http://localhost:5000**.

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/me` | ✓ | Get current user |
| PUT | `/api/auth/profile` | ✓ | Update profile |
| PUT | `/api/auth/password` | ✓ | Change password |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | — | List + filter products |
| GET | `/api/products/:id` | — | Single product |

### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cart` | ✓ | Get cart |
| POST | `/api/cart/add` | ✓ | Add item |
| PUT | `/api/cart/update` | ✓ | Update quantity |
| DELETE | `/api/cart/remove/:id` | ✓ | Remove item |
| DELETE | `/api/cart/clear` | ✓ | Clear cart |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | ✓ | Place order |
| GET | `/api/orders` | ✓ | My orders |
| GET | `/api/orders/:id` | ✓ | Order detail |
| PUT | `/api/orders/:id/cancel` | ✓ | Cancel order |

### Admin
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/admin/dashboard` | Admin | Stats + charts data |
| GET/POST | `/api/admin/products` | Admin | List / create products |
| PUT/DELETE | `/api/admin/products/:id` | Admin | Edit / delete product |
| GET | `/api/admin/orders` | Admin | All orders |
| PUT | `/api/admin/orders/:id/status` | Admin | Update order status |
| GET | `/api/admin/users` | Admin | All users |
| PUT | `/api/admin/users/:id/toggle` | Admin | Activate/deactivate user |

---

## 📊 Features for SPM & Metrics Study

This project is ideal for studying:

### Functional Point Analysis (FPA)
- **External Inputs:** Register, Login, Add to Cart, Place Order, Update Profile
- **External Outputs:** Product Catalog, Order Summary, Dashboard Charts
- **Internal Logic Files:** User, Product, Order, Cart models
- **External Queries:** Search, Filter, Pagination

### Cyclomatic Complexity
- Order status pipeline (6 states)
- Cart total calculation logic
- Auth middleware branching

### COCOMO Estimation
- ~2000 SLOC (backend) + ~2500 SLOC (frontend)
- Organic mode — small team, familiar tech

### Metrics to Measure
- **Response Time:** API latency per endpoint
- **Error Rate:** 4xx/5xx rates under load
- **Code Coverage:** Unit + integration tests
- **Defect Density:** Bugs per KLOC
- **Feature Velocity:** Stories/sprint

---

## 🔐 Roles

| Role | Permissions |
|------|-------------|
| Guest | Browse products, view menu |
| Customer | + Cart, Checkout, Orders, Profile |
| Admin | + Admin panel, CRUD products, manage orders & users |

---

## 🎨 Design

- **Palette:** Cocoa browns, cream whites, gold accents
- **Fonts:** Playfair Display (headings), Lato (body), Dancing Script (accents)
- **Style:** Warm, artisan bakery aesthetic

---

*Built for academic purposes — SPM & Software Measurement & Metrics coursework.*
