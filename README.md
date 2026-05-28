# Lendsqr Frontend Engineer Assessment

A pixel-perfect implementation of the Lendsqr Admin Console, built as part of the Lendsqr Frontend Engineering Assessment.

## 🔗 Live Demo
> Deploy URL will be: `https://lakshay-lendsqr-fe-test.vercel.app`

## 🛠️ Tech Stack

- **React 19** with **TypeScript**
- **SCSS** for styling (SASS modules)
- **React Router v6** for client-side routing
- **TanStack Query (React Query v5)** for data fetching & caching
- **Vitest** + **Testing Library** for unit testing
- **Vite 8** as the build tool

## 📁 Project Structure

```
src/
├── __tests__/          # Unit test files
├── assets/             # Static assets
├── components/         # Reusable UI components
│   ├── DashboardLayout/
│   ├── Header/
│   ├── Pagination/
│   ├── Sidebar/
│   └── StatusBadge/
├── pages/              # Route-level page components
│   ├── Login/
│   ├── Users/
│   └── UserDetails/
├── services/           # API layer & mock data generation
├── styles/             # Global SCSS variables, mixins, reset
├── types/              # TypeScript interfaces
└── utils/              # Utility helpers (localStorage)
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone https://github.com/lakshay-lendsqr-fe-test/lendsqr-fe-test.git
cd lendsqr-fe-test
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Testing

```bash
npm run test          # Run tests in watch mode
npx vitest run        # Run tests once (CI mode)
```

### Build

```bash
npm run build
npm run preview       # Preview the production build
```

## 📄 Pages

### 1. Login Page (`/login`)
- Email/password form with validation
- Show/hide password toggle
- Redirects to dashboard on success
- Fully responsive (mobile-first)

### 2. Users Page (`/dashboard/users`)
- Displays 4 stat cards (Total Users, Active Users, Users with Loans, Users with Savings)
- Table with **500 mock users** fetched from a simulated API
- Per-column filter dropdown with fields: Organization, Username, Email, Date, Phone, Status
- Pagination with configurable items per page (10/20/50/100)
- 3-dot action menu per row: View Details, Blacklist User, Activate User
- Status badges: Active / Inactive / Pending / Blacklisted

### 3. User Details Page (`/dashboard/users/:id`)
- Breadcrumb navigation back to users
- User profile header with avatar, name, tier (star rating), balance
- 6 content tabs: General Details, Documents, Bank Details, Loans, Savings, App and System
- General Details contains Personal Info, Education & Employment, Socials, Guarantor sections
- User data loaded from **localStorage** (cached on navigation) with API fallback

## 🧪 Tests

26 tests across 4 test files:

| Test File | Tests |
|-----------|-------|
| `Login.test.tsx` | Form rendering, validation (empty/invalid email/short password), password toggle, navigation |
| `Pagination.test.tsx` | Page buttons, prev/next disabled states, page change callbacks, ellipsis |
| `StatusBadge.test.tsx` | All 4 statuses rendered with correct accessible labels |
| `localStorage.test.ts` | Save/retrieve/clear user, null returns, array storage, overwrites |

## 💡 Technical Decisions

### Mock API
Generated 500 realistic user records locally using a seeded generator (`src/services/mockData.ts`). This avoids third-party API rate limits and ensures consistent data across sessions.

### State Management
Used **TanStack Query** for server state (user list caching, 5-min stale time) and React's built-in `useState` for local UI state. No global state library needed for this scope.

### localStorage Strategy
When navigating to User Details, the full user object is stored in `localStorage` before navigation. On load, the details page reads localStorage first (instant UX) and falls back to the API if the user is accessing the URL directly.

### SCSS Architecture
- `_variables.scss` — Design tokens (colors, spacing, typography, breakpoints)
- `_mixins.scss` — Reusable patterns (responsive breakpoints, flex helpers, status badge mixin)
- `globals.scss` — Reset + base styles imported once in `main.tsx` via `App.tsx`
- All component styles use SCSS Modules for scoping

### Responsiveness
Three breakpoints implemented via mixins:
- **Mobile** (≤576px): Single column layouts, hidden nav elements
- **Tablet** (≤768px): Stacked panels, simplified headers  
- **Laptop** (≤1024px): Collapsible sidebar, adjusted grid columns

## 🎨 Design Reference

Based on the Figma design: [Lendsqr Frontend Engineering Assessment](https://www.figma.com/file/ZKILoCoIoy1IESdBpq3GNC/Frontend?node-id=5530%3A0)

Color palette:
- Primary: `#39CDCC` (teal)
- Secondary: `#213F7D` (deep blue)
- Active: `#39CD62`
- Pending: `#E9B200`
- Blacklisted: `#E4033B`

## 📬 Submission

- **GitHub**: [github.com/lakshay/lendsqr-fe-test](https://github.com/lakshay/lendsqr-fe-test)
- **Live URL**: `https://lakshay-lendsqr-fe-test.vercel.app`
- **Documentation**: This README

---

Built by Lakshay for the Lendsqr Frontend Engineering Assessment V2.
