# 🛒 E-Shop: Modern E-Commerce Storefront

A professional, high-performance e-commerce storefront built with **React**, **TypeScript**, and **Vite**. This project demonstrates industry-standard practices including global state management, URL-synchronized filtering, dynamic pagination, and robust production-ready responsive design.

---

## 🚀 Pro Features

### 🛍️ Smart Product Discovery
- **Dynamic Grid & Filtering**: Real-time product fetching with human-readable category slugs (e.g., `?category=electronics`) for SEO Excellence.
- **Price Sorting**: High-performance client-side sorting with **semantic labeling** for better accessibility.
- **Intelligent Pagination**: Advanced **Ellipsis Logic** (e.g., `1 2 ... 10`) ensures the navigation bar remains clean and responsive on all devices without horizontal overflow.
- **LCP Optimization**: Strategic use of `fetchPriority="high"` and `loading="eager"` for the hero banner to ensure near-instant visual delivery.

### 💳 Checkout Success Lifecycle
- **Payment Simulation**: Realistic checkout flow with "Processing" states and a timed delay (1.2s) to mimic payment gateway integration.
- **High-Fidelity Success Modal**: A glassmorphic, animated modal featuring dynamic Order ID generation.
- **Automated Cleanup**: The application automatically clears the cart persistence and handles session management post-purchase.
- **Smart Navigation**: Automatic redirection to the Home page after a successful order is placed.

### 🌓 Professional Theme Engine
- **Dark & Light Mode**: A persistent theme engine with `localStorage` synchronization.
- **Theme-Aware UI**: Skeleton loaders, toast notifications, and modals all adapt dynamically to the users preferred theme.

### 📱 Responsive Design & UX Stability
- **Mobile-First Excellence**: Specialized vertical stacking for cart items and optimized layouts for iPad/Tablet portrait viewports.
- **Scroll Stability**: Uses modern CSS **Dynamic Viewport Units (`100dvh`)** to handle mobile browser bars correctly, preventing the "unreachable content" bug common in standard CSS.
- **Smooth Inertia Scrolling**: Optimized for iOS Safari with native-feeling momentum scrolling.
- **Skeleton Loaders**: Custom pulsing placeholders for Products, Categories, and **Section Titles** to eliminate Cumulative Layout Shift (CLS).
- **Polished Header**: High-fidelity cart navigation with group-hover animations and theme-aware persistent badges.

### 🔧 Infrastructure & Deployment
- **SPA Routing Fix**: Includes `vercel.json` with rewrite rules to ensure seamless navigation and direct page refreshes on production environments.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: React Context API
- **Routing**: [React Router](https://reactrouter.com/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)
- **Testing**: [Playwright](https://playwright.dev/)

---

## 📦 Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed. You can use either **npm** or **pnpm** (recommended) as your package manager.

If you prefer using **pnpm** but don't have it installed yet, run:
```bash
npm install -g pnpm
```

### Installation & Development

1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd e-commerce
   
   # Using pnpm
   pnpm install
   
   # Using npm
   npm install
   ```

2. **Environment Setup**:
   Create a `.env` file in the root directory and add the public API base URL:
   ```bash
   VITE_API_BASE_URL=https://api.escuelajs.co/api/v1
   ```

3. **Start Development**:
   ```bash
   # Using pnpm
   pnpm run dev
   
   # Using npm
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173).

4. **Build for Production**:
   ```bash
   # Using pnpm
   pnpm run build
   
   # Using npm
   npm run build
   ```

5. **Start Production Preview**:
   ```bash
   # Using pnpm
   pnpm run start
   
   # Using npm
   npm run start
   ```

---

## 🧪 E2E Quality Assurance

We use **Playwright** for a comprehensive test suite covering:
- Homepage loading & grid verification (with latency resilience).
- Full "Add to Cart" and Checkout navigation logic.
- URL state persistence for categories and sorting.

```bash
# Using pnpm
pnpm test:e2e       # Run terminal tests
pnpm test:e2e:ui    # Visual interaction mode

# Using npm
npm run test:e2e    # Run terminal tests
npm run test:e2e:ui # Visual interaction mode
```

---

## 📂 Project Anatomy

e-commerce/
├── public/                 # Static assets (Favicons)
│   └── assets/             # Global high-resolution images
├── src/
│   ├── components/         # Modular UI (Headers, Modals, Skeletons)
│   ├── context/            # Global State (Cart & Theme Persistence)
│   ├── pages/              # Primary Views (Home, Cart, ProductDetail)
│   ├── services/           # Data Layer (API fetching logic)
│   ├── types/              # Centralized TypeScript definitions
│   ├── App.tsx             # Main routing & layout configuration
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles & Tailwind base
├── tests/                  # Playwright E2E test suite
├── vercel.json             # Production SPA routing rules
├── tailwind.config.cjs     # Design system tokens
└── tsconfig.json           # TypeScript configuration