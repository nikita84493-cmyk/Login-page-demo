# LUXORA – The Art of Modern Shopping

LUXORA is a modern luxury e-commerce web application built with **React**, **TypeScript**, **Tailwind CSS**, and **React Router**. Designed with an editorial black, white, beige, and soft-gold aesthetic, it provides a complete storefront, search and filtering catalog, persistent shopping cart, protected checkout, simulated demo payment methods, and order confirmation workflow.

---

## Key Features

- **Editorial Storefront (`/`)**: Full luxury hero showcase, featured collections (`Fashion`, `Electronics`, `Accessories`, `Lifestyle`), best-selling pieces, brand philosophy, client testimonials, and interactive concierge contact form.
- **Explore Catalog (`/explore`) & Product Details (`/product/:id`)**: 12 curated products priced in Indian Rupees (`₹`) with real-time search, category filters, price sorting, variant selection, and specification details.
- **Persistent Shopping Cart (`/cart` & Slide-Over Bag Drawer)**: Add/remove products, update quantities, automatic subtotal & complimentary shipping calculation (`₹15,000+`), persisted in `localStorage`.
- **Authentication (`/login`)**:
  - Uses **Firebase Authentication** automatically when `VITE_FIREBASE_*` environment variables are provided.
  - Defaults to a clearly labelled **Demo Authentication System** (`demo@luxora.in` / `Luxora@2026` or new user registration) persisted in `localStorage` for immediate practical demonstration.
- **Protected Checkout & Demo Payments (`/checkout`)**: Requires authenticated user session, validates Indian delivery details (10-digit phone, 6-digit PIN), and offers three clearly labelled **DEMO** payment flows:
  1. Cash on Delivery (Demo)
  2. UPI Payment (Demo Interface)
  3. Card Payment (Demo Interface — simulated validation only; no real card credentials are collected or stored)
- **Order Confirmation (`/order-success/:orderId`) & History (`/account`)**: Generates unique Order IDs (`LUX-YYYY-XXXXX`), saves order receipts in `localStorage`, and provides an itemized confirmation screen.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, React Router (`react-router-dom`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React (`lucide-react`)
- **Authentication**: Optional Firebase Auth (`firebase/auth`) with built-in Demo Auth fallback
- **Build Tool**: Vite

---

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── vercel.json
├── vite.config.ts
└── src/
    ├── assets/images/        # Curated studio photography
    ├── components/           # Navbar, CartDrawer, ProductCard, ProductVisual, Footer
    ├── context/              # AuthContext, CartContext, ToastContext
    ├── data/                 # 12-product catalog, collections, testimonials
    ├── lib/                  # Optional Firebase initializer
    ├── pages/                # Home, Explore, ProductDetail, About, Login, Cart, Checkout, OrderSuccess, Account
    ├── types/                # Shared TypeScript interfaces
    ├── utils/                # INR formatting & form validation helpers
    ├── App.tsx               # Route definitions & ProtectedRoute guard
    ├── index.css             # Theme tokens & typography
    └── main.tsx
```

---

## Local Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Optional Firebase Authentication setup**:
   Copy `.env.example` to `.env` and populate `VITE_FIREBASE_*` keys if you wish to use live Firebase Authentication. If omitted, the app runs seamlessly in Demo Authentication mode.

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Type-check and build for production**:
   ```bash
   npm run lint
   npm run build
   ```

---

## GitHub Upload Instructions

```bash
git init
git add .
git commit -m "Initial commit: LUXORA modern luxury e-commerce platform"
git branch -M main
git remote add origin https://github.com/<your-username>/luxora-ecommerce.git
git push -u origin main
```

---

## Vercel Deployment

The repository includes `vercel.json` configured for React Router client-side routing rewrites.

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Optional) Add `VITE_FIREBASE_*` environment variables in Vercel Project Settings if using Firebase Authentication.
5. Click **Deploy**.
