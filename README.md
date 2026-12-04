# Import & Export Project Architecture

A modern, scalable full-stack application structure built with **Node.js + Express** on the backend and **React.js + Vite** on the frontend, featuring a dynamic UI/UX design system that seamlessly scales across desktop, tablet, and mobile displays.

---

## 🏗️ Architecture Breakdown

```text
ImportAndExport Project/
├── package.json               # Monorepo task runner (Concurrently)
├── README.md                  # Project documentation & setup instructions
├── .gitignore                 # Root gitignore rule set
│
├── server/                    # Node.js + Express REST API Server
│   ├── src/
│   │   ├── config/            # Environment & app configurations
│   │   ├── controllers/       # Controller handlers (Business logic handlers)
│   │   ├── middleware/        # Express request middlewares (cors, errors, logger)
│   │   ├── routes/            # Express endpoint definitions (/api/...)
│   │   ├── services/          # Data processing & mock DB logic
│   │   ├── utils/             # Standardized HTTP response utilities
│   │   └── index.js           # Express app bootstrap
│   ├── .env.example           # Server environment config reference
│   └── package.json           # Backend dependency manifest
│
└── client/                    # React.js + Vite Web Application
    ├── src/
    │   ├── assets/            # Static assets & graphics
    │   ├── components/        # Reusable component library
    │   │   ├── common/        # UI primitives (Buttons, Cards, Badges, Modals, ThemeToggle)
    │   │   ├── dashboard/     # Page-specific dynamic widgets (Metrics, DataGrid, Status)
    │   │   └── layout/        # App shell (Navbar, Sidebar, Footer)
    │   ├── context/           # Global React Context (Theme management)
    │   ├── hooks/             # Custom custom hooks (useFetch, useWindowSize)
    │   ├── pages/             # View pages (Dashboard, Analytics, Settings)
    │   ├── services/          # API integration layer (HTTP fetch wrappers)
    │   ├── utils/             # Data formatters & calculations
    │   ├── App.jsx            # Core layout & route manager
    │   ├── index.css          # Design system, CSS tokens, glassmorphism, responsive styles
    │   └── main.jsx           # React app mount
    ├── index.html             # Main HTML5 page with SEO meta tags
    ├── vite.config.js         # Vite configuration with API proxy support
    └── package.json           # Frontend dependency manifest
```

---

## ⚡ Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [npm](https://www.npmjs.com/) (v8.0.0 or higher)

### 1. Install Dependencies
Run the initial setup command from the project root directory:
```bash
# Install root, backend server, and frontend client dependencies
npm run setup
```
*(Or install individually: `cd server && npm install`, then `cd client && npm install`)*

### 2. Run Development Mode
Launch both the Node.js backend API and the React Vite frontend concurrently with one command:
```bash
npm run dev
```

- **Frontend Client:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000/api](http://localhost:5000/api)

---

## 🎨 UI/UX Features

- **Theme Engine:** Built-in Light/Dark mode with seamless context switching and system preference auto-detection.
- **Glassmorphic UI:** Sleek modern aesthetics, frosted glass cards, subtle glows, and curated HSL color gradients.
- **Adaptive Layout:** Responsive drawer sidebar, mobile navigation header, dynamic grid math, and fluid typography.
- **Data Visualizations & Tables:** Interactive metric cards, searchable dynamic data tables with status pills, pagination, and actionable modals.
- **Live Health Monitor:** Real-time API connection ping status indicator integrated directly into the top navigation.

---

## 🌟 Logistics Hub Suite

Enterprise-grade booking interface (`InteractiveLogisticsHub.jsx`) built with Framer Motion:

- **Customer Access:** Fast login portal and account registration.
- **Quote Engine:** Multimodal freight pricing (Road, Air, Sea, Contract) with port autocomplete, 180° swap, and live rate breakdowns.
- **Shipment Tracking:** GPS tracking, quick demo lookups, progress meters, and status timelines.

---

## 🔐 KPL Portal Login Selection Page (`PortalLogin.jsx`)

The KPL Portal Login Selection Page provides a unified, enterprise-grade authentication gateway designed specifically for global trade and logistics operations:

### 1. Visual & Layout Hierarchy
- **Brand Identity:** High-resolution transparent KPL logo centered at the top edge, featuring the signature navy typography, orange swoop, and orbital globe.
- **Background Layer:** Edge-to-edge non-zooming dotted world map (`KPL_Background_Fitted.png` / `KPL_Background_4K.png`) with subtle orange gradient shipping route overlays.
- **Main Container:** 680px centered elevated card with 24px rounded corners, `#FFD6B5` border, warm upper-right radial glow, and soft shadow.
- **Heading:** `"Portal Logins"` flanked by horizontal gradient orange accent lines, followed by the `"Access Your Account"` subheading.

### 2. Six Portal Login Cards (2 Columns × 3 Rows)
1. **Customer Login:** `Track your shipments, manage orders` (UserRound icon)
2. **Partner Login:** `Collaborate with us globally` (Handshake icon)
3. **Agent Login:** `Manage bookings and shipments` (UsersRound icon)
4. **Employee Portal:** `Access internal systems` (BriefcaseBusiness icon)
5. **Admin Login:** `Manage portal operations` (Settings icon)
6. **Vendor Login:** `Partner for growth` (Store icon)

Each card features an orange gradient circular icon container, thin orange vertical separator (`#FF7900`), bold title, multiline description, and an interactive circular arrow button on the right.

### 3. Action Controls & Modals
- **OR Separator:** Styled horizontal line divider with centered `"OR"` tag.
- **Secure Login Button:** Gradient pill button (`linear-gradient(135deg, #FF9A35 0%, #FF7900 55%, #FF6500 100%)`) with lock icon and smooth hover elevation.
- **Forgot Password Flow:** Modal with work email validation and simulated recovery link dispatch.
- **Need Help Flow:** 24/7 Global Enterprise Help Desk modal with direct phone line, support email, and live chat indicator.
- **Interactive Authentication Drawer:** Real-time sign-in dialog with email, password visibility toggle, 30-day device remember checkbox, and loader animation.

### 4. Route Mappings
- Main selection page: `/portal-login`, `/portal-logins`, `/login`
- Sub-portal routes: `/customer/login`, `/partner/login`, `/agent/login`, `/employee/login`, `/admin/login`, `/vendor/login`
- Navigation trigger: Home hero section **"Existing Customer → Login"** button (highlighted in green).

- **AI Assistant:** 24/7 interactive logistics co-pilot drawer.
