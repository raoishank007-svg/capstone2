# GymOS — Gym Membership Management System

> A production-ready capstone project built with React (Vite), Redux Toolkit, React Router v6, Tailwind CSS, and a simulated Mock API. Inspired by the minimalist design language of Apple and Tesla.

---

## Table of Contents

1. [Problem Definition](#1-problem-definition)
2. [Live Demo & Credentials](#2-live-demo--credentials)
3. [Tech Stack](#3-tech-stack)
4. [Folder Structure](#4-folder-structure)
5. [Architecture Overview](#5-architecture-overview)
6. [Feature Checklist](#6-feature-checklist)
7. [Component Architecture](#7-component-architecture)
8. [Redux State Management](#8-redux-state-management)
9. [Mock API Layer](#9-mock-api-layer)
10. [Protected Routing](#10-protected-routing)
11. [Performance Optimizations](#11-performance-optimizations)
12. [Error Boundary](#12-error-boundary)
13. [Dark / Light Mode](#13-dark--light-mode)
14. [Dashboard Charts](#14-dashboard-charts)
15. [Real-Time Membership Extension](#15-real-time-membership-extension)
16. [Multi-Step Onboarding Form](#16-multi-step-onboarding-form)
17. [Getting Started](#17-getting-started)
18. [Deployment to Vercel](#18-deployment-to-vercel)
19. [Environment & Configuration](#19-environment--configuration)
20. [Grading Rubric Compliance](#20-grading-rubric-compliance)

---

## 1. Problem Definition

### The Challenge

Traditional gyms struggle with paper-based or fragmented membership tracking:

- **No unified view** of active vs. expired members
- **Manual renewal processes** that lag behind real-time state
- **No role separation** between admin workflows and member self-service
- **Tedious onboarding** with no guided, validated data entry flow
- **No analytics** to understand gym traffic patterns and member utilization

### The Solution — GymOS

GymOS is a single-page web application that provides:

| Stakeholder | Problem Solved |
|-------------|----------------|
| **Gym Admin** | Unified dashboard with real-time member status, traffic charts, expiry alerts, full CRUD, and single-click membership renewal |
| **Gym Member** | Self-service portal showing personal membership status, check-in history, expiry countdown, and one-click renewal |
| **Operations** | Structured onboarding with validated multi-step enrollment, preventing data errors at the source |

### Key Design Decisions

- **In-memory Mock API** simulates a real REST backend with intentional latency (400–600 ms) so loading states are exercised in development.
- **Redux Toolkit** manages all async state — the membership extension flow updates Redux immediately on API success, so the UI transitions from "Expired → Active" without any page reload.
- **Role-based routing** ensures admins and members see completely different interfaces; route guards redirect unauthorized access.

---

## 2. Live Demo & Credentials

| Role   | Email               | Password   |
|--------|---------------------|------------|
| Admin  | admin@gymos.com     | Admin@123  |
| Member | member@gymos.com    | Member@123 |

The login page shows clickable "quick fill" buttons for both demo accounts.

---

## 3. Tech Stack

| Category        | Technology                      | Version   |
|-----------------|---------------------------------|-----------|
| Framework       | React                           | 18.3      |
| Build Tool      | Vite                            | 5.x       |
| State Management| Redux Toolkit + React-Redux     | 2.x / 9.x |
| Routing         | React Router DOM                | 6.x       |
| Styling         | Tailwind CSS                    | 3.x       |
| Charts          | Recharts                        | 2.x       |
| HTTP (simulated)| Axios-compatible Fetch / Promise| native    |
| Fonts           | Syne (display) + DM Sans + DM Mono | Google Fonts |
| Icons           | Inline SVG (zero dependency)    | —         |
| Deployment      | Vercel                          | —         |

---

## 4. Folder Structure

```
gym-membership-management/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── mockApi.js            # Simulated REST backend (full CRUD + auth)
│   ├── app/                      # (reserved for future app-level hooks)
│   ├── components/
│   │   ├── auth/                 # (guard components live in router/)
│   │   ├── charts/
│   │   │   ├── GymTrafficBar.jsx # Recharts BarChart — weekly gym traffic
│   │   │   └── MemberUsageDonut.jsx # Recharts PieChart — member status donut
│   │   ├── common/
│   │   │   ├── AppLayout.jsx     # Shell: sidebar, topbar, outlet
│   │   │   ├── ErrorBoundary.jsx # Class-based global error boundary
│   │   │   ├── PageLoader.jsx    # Full-page spinner (used by Suspense)
│   │   │   ├── StatCard.jsx      # KPI metric card
│   │   │   ├── ThemeToggle.jsx   # Dark/light animated toggle
│   │   │   └── ToastContainer.jsx# Auto-dismiss toast notifications
│   │   ├── members/
│   │   │   ├── MembersFilter.jsx # Search + status/plan filter bar
│   │   │   └── MembersTable.jsx  # Data table with per-row extend action
│   │   └── onboarding/
│   │       └── OnboardingForm.jsx# 4-step wizard with validation
│   ├── hooks/                    # (reserved for custom hooks)
│   ├── pages/
│   │   ├── AdminDashboard.jsx    # Admin KPIs, charts, recent members
│   │   ├── LoginPage.jsx         # Auth page with demo credential hints
│   │   ├── MemberDashboard.jsx   # Self-service member view
│   │   ├── MemberDetailPage.jsx  # Admin: view, edit, delete, extend
│   │   ├── MembersPage.jsx       # Admin: members list + filters
│   │   ├── NotFoundPage.jsx      # 404
│   │   ├── OnboardingPage.jsx    # Wraps OnboardingForm
│   │   └── PlansPage.jsx         # Plan cards + comparison table
│   ├── router/
│   │   └── index.jsx             # createBrowserRouter + guards + lazy()
│   ├── store/
│   │   ├── index.js              # configureStore
│   │   └── slices/
│   │       ├── analyticsSlice.js # Summary, traffic, usage thunks
│   │       ├── authSlice.js      # Login/logout, session persistence
│   │       ├── membersSlice.js   # Full CRUD + extend + per-row loading
│   │       ├── plansSlice.js     # Plans fetch
│   │       └── uiSlice.js        # Theme, sidebar, toasts, modal
│   ├── styles/
│   │   └── index.css             # Tailwind + custom component layer
│   └── main.jsx                  # Entry point: Provider + ErrorBoundary + Router
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                   # SPA rewrite + asset cache headers
└── vite.config.js                # Path aliases + code splitting chunks
```

---

## 5. Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                            │
│  ┌──────────┐   ┌──────────────┐   ┌─────────────────┐ │
│  │  Router  │──▶│  Page (lazy) │──▶│   Components    │ │
│  │ (guards) │   │  Suspense    │   │   (pure UI)     │ │
│  └──────────┘   └──────┬───────┘   └────────┬────────┘ │
│                        │ dispatch             │ select   │
│                  ┌─────▼──────────────────────▼──────┐  │
│                  │         Redux Store                │  │
│                  │  auth │ members │ ui │ analytics   │  │
│                  └─────────────┬──────────────────────┘  │
│                                │ createAsyncThunk        │
│                  ┌─────────────▼──────────────────────┐  │
│                  │         Mock API Layer              │  │
│                  │  (in-memory, simulated latency)     │  │
│                  └────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 6. Feature Checklist

### Structural Requirements

- [x] **README** — Comprehensive problem definition, architecture, and deployment docs (this file)
- [x] **Responsive component architecture** — Mobile-first, collapses sidebar, stacks grids on small screens
- [x] **Redux global state** — Theme, session/auth, UI toasts/modal in Redux; no prop drilling
- [x] **Mock API with full CRUD** — `membersAPI` supports GET all, GET by ID, POST, PUT, DELETE, plus extend and check-in
- [x] **React.lazy + Suspense** — Every page is lazy-loaded; `PageLoader` is the Suspense fallback
- [x] **Global Error Boundary** — Class component wrapping the entire tree; shows dev details in development
- [x] **vite.config.js** — Path aliases (`@`, `@api`, `@components`, etc.), manual chunk splitting
- [x] **Vercel deployment** — `vercel.json` with SPA rewrite + cache headers; instructions below

### Advanced Features

- [x] **Protected routing** — `RequireAuth`, `RequireAdmin`, `RequireMember`, `GuestOnly` guards; role-based auto-redirect
- [x] **Multi-step onboarding form** — 4-step wizard (Personal Info → Plan → Emergency → Review) with per-step validation
- [x] **Dark/light mode** — Animated toggle; preference persisted in `localStorage`; no FOUC (applied before React hydration)
- [x] **Recharts dashboard** — Donut chart (member status) + Bar chart (weekly gym traffic by session time)
- [x] **Real-time extend/renew** — `extendMembership` thunk → API call → Redux state update → UI changes from Expired to Active instantly with per-row loading spinner

---

## 7. Component Architecture

### Shared / Common

| Component | Responsibility |
|-----------|---------------|
| `AppLayout` | Fixed sidebar + topbar shell; renders `<Outlet />` |
| `ErrorBoundary` | Catches runtime errors; shows friendly fallback + dev stack trace |
| `PageLoader` | Animated spinner used by `Suspense` and manual loading states |
| `StatCard` | KPI tile with icon, value, label, optional trend badge |
| `ThemeToggle` | Toggle switch; dispatches `toggleTheme` to Redux |
| `ToastContainer` | Portal-style toast stack; auto-dismisses via `setTimeout` |

### Feature Components

| Component | Responsibility |
|-----------|---------------|
| `MembersTable` | Renders filtered members; per-row `ExtendButton` with isolated loading state |
| `MembersFilter` | Controlled search + two dropdowns; all state in Redux |
| `OnboardingForm` | 4-step multi-page wizard with field-level validation per step |
| `MemberUsageDonut` | Recharts `PieChart` with inner label showing total |
| `GymTrafficBar` | Recharts `BarChart` for morning/afternoon/evening traffic |

---

## 8. Redux State Management

### Store Slices

#### `authSlice`
- **State**: `{ user, token, loading, error }`
- **Persistence**: `sessionStorage` (survives page refresh within session)
- **Thunks**: `loginThunk`, `logoutThunk`
- **Selectors**: `selectUser`, `selectIsAdmin`, `selectIsAuthenticated`

#### `membersSlice`
- **State**: `{ list, selectedMember, loading, actionLoading, error, searchQuery, filterStatus, filterPlan }`
- **`actionLoading`**: Object keyed by `memberId` — enables per-row loading spinners without blocking the whole table
- **Thunks**: `fetchMembers`, `fetchMemberById`, `createMember`, `updateMember`, `deleteMember`, `extendMembership`, `checkInMember`
- **Key selector**: `selectFilteredMembers` — derived selector that applies all three filters client-side

#### `uiSlice`
- **State**: `{ theme, sidebarOpen, mobileSidebar, toasts, modal }`
- **Theme**: Applied to `document.documentElement.classList` and saved to `localStorage` on every toggle
- **Toasts**: Array of `{ id, type, message, duration }` — each `Toast` auto-removes itself after `duration` ms

#### `analyticsSlice`
- **State**: `{ summary, traffic, memberUsage, loading, error }`
- **Computed on the server (mock)**: Revenue, active/expired counts, utilization rate

#### `plansSlice`
- **State**: `{ list, loading, error }`
- Fetched once; used by `OnboardingForm` for plan selection

---

## 9. Mock API Layer

`src/api/mockApi.js` exports four API namespaces:

```js
authAPI    → login(), logout()
membersAPI → getAll(), getById(), create(), update(), delete(), extendMembership(), checkIn()
plansAPI   → getAll()
analyticsAPI → getSummary(), getTraffic(), getMemberUsage()
```

**Design principles:**
- All functions return `{ ok: true, data }` on success and throw an `Error` with a `.status` property on failure
- A `delay(ms)` helper adds 400–600 ms of simulated network latency so loading states are tested in dev
- Seed data includes 8 members across 3 plans, with a mix of active and expired statuses
- `extendMembership` recalculates from today if expired, or from the current expiry if active

---

## 10. Protected Routing

Four guard components wrap route elements in `router/index.jsx`:

| Guard | Behaviour |
|-------|-----------|
| `RequireAuth` | Redirects to `/login` if no valid session token |
| `RequireAdmin` | Redirects to `/dashboard` if authenticated user is not an admin |
| `RequireMember` | Redirects to `/admin` if the authenticated user is an admin |
| `GuestOnly` | Redirects to the appropriate dashboard if already logged in |

All guards read directly from Redux selectors — no context or localStorage reads at the route level.

---

## 11. Performance Optimizations

### Code Splitting

Every page component is wrapped in `React.lazy()`:

```js
const AdminDashboard = lazy(() => import('@pages/AdminDashboard'))
```

`vite.config.js` uses `manualChunks` to split vendor bundles:

```js
manualChunks: {
  'react-vendor': ['react', 'react-dom', 'react-router-dom'],
  'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
  'chart-vendor': ['recharts'],
}
```

This means a member who never visits the admin dashboard never downloads `recharts` or admin page code.

### Suspense Fallback

```jsx
<Suspense fallback={<PageLoader />}>
  <AdminDashboard />
</Suspense>
```

`PageLoader` is a lightweight spinner that renders instantly from the main bundle.

### Derived Selectors

`selectFilteredMembers` derives the filtered list from Redux state without extra renders — it only recomputes when `list`, `searchQuery`, `filterStatus`, or `filterPlan` changes.

---

## 12. Error Boundary

`src/components/common/ErrorBoundary.jsx` is a **class component** (required for React error boundaries):

```jsx
static getDerivedStateFromError(error) {
  return { hasError: true, error }
}

componentDidCatch(error, errorInfo) {
  // Production: send to Sentry, LogRocket, etc.
  console.error('[ErrorBoundary]', error, errorInfo)
}
```

Features:
- Friendly UI with "Go Home" and "Reload" buttons
- In `development` mode (`import.meta.env.DEV`), shows full error + component stack in a collapsible `<details>` block
- Wraps the entire application tree in `main.jsx`

---

## 13. Dark / Light Mode

### Persistence strategy

1. On app boot, `main.jsx` reads `localStorage.getItem('gymos_theme')` **before React renders** and applies `document.documentElement.classList.add('dark')` if needed — eliminating flash of unstyled content (FOUC).
2. `uiSlice.js` also reads `localStorage` for its initial state, matching system preference if no saved value exists.
3. Every `toggleTheme` dispatch calls `applyTheme()` which updates both `classList` and `localStorage` atomically.

### Tailwind dark mode

All styles use the `dark:` variant (class strategy):

```js
// tailwind.config.js
darkMode: 'class'
```

---

## 14. Dashboard Charts

### Member Status Donut (`MemberUsageDonut`)

- **Library**: `recharts` `PieChart` with `innerRadius` creating the donut hole
- **Data**: Fetched via `analyticsAPI.getMemberUsage()` → Redux → component
- **Centre label**: Absolutely positioned `div` showing total member count
- **Custom tooltip**: Styled card matching the app's design system

### Weekly Traffic Bar (`GymTrafficBar`)

- **Library**: `recharts` `BarChart`
- **Data**: 7-day traffic split into morning / afternoon / evening sessions
- **Theme-aware**: Axis and grid colors switch between dark and light mode via `selectIsDark`
- **Custom tooltip**: Same design-system card as the donut

---

## 15. Real-Time Membership Extension

This is the flagship real-time feature. Here's the exact data flow:

```
User clicks "Renew" button (status: "Expired")
    │
    ▼
dispatch(extendMembership({ id: 'm002', days: 30 }))
    │
    ▼
actionLoading['m002'] = true  →  button shows spinner
    │
    ▼
membersAPI.extendMembership('m002', 30)  [~600ms simulated latency]
    │ updates in-memory mock data
    ▼
extendMembership.fulfilled
    │
    ├── delete actionLoading['m002']     → spinner disappears
    ├── members.list[idx] = updatedMember  → status: "active", new expiryDate
    ├── selectedMember = updatedMember   → detail view also updates
    │
    ▼
React re-renders MembersTable row:
  "Expired" badge  →  "Active" badge  (no page reload)
  "Renew" button   →  "Extend" button
Toast: "Priya Mehta's membership extended by 30 days."
```

The key insight: `actionLoading` is a **per-member** map (`{ [memberId]: boolean }`), not a global boolean — so extending member A does not show a spinner on member B's row.

---

## 16. Multi-Step Onboarding Form

The 4-step wizard in `OnboardingForm.jsx`:

| Step | Fields | Validation |
|------|--------|-----------|
| 1. Personal Info | Name, Email, Phone, DOB, Gender | Name ≥ 3 chars, valid email regex, valid phone regex |
| 2. Select Plan | Plan (radio card) | Must select a plan |
| 3. Emergency Info | Contact name, phone, relation, health notes | Name required, valid phone |
| 4. Review | Read-only summary | — (submit on confirm) |

**Validation approach**: Pure functions in a `validators` object; `validate(fields, data)` runs only the fields relevant to the current step — so step 2 errors don't block step 1's "Continue".

**Progress indicator**: Step circles go from grey → brand-green → checkmark as the user advances. A progress bar fills proportionally.

**On submit**: `dispatch(createMember(data))` → optimistically adds to Redux list → navigates to `/members`.

---

## 17. Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/gym-membership-management.git
cd gym-membership-management

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app opens at `http://localhost:5173`.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## 18. Deployment to Vercel

### Method A — Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Build and deploy
npm run build
vercel --prod
```

Follow the CLI prompts. Vercel auto-detects Vite.

### Method B — GitHub Integration

1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Vercel auto-detects Vite settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

### Why `vercel.json` is Required

React Router uses `createBrowserRouter` which relies on the HTML5 History API. Without the rewrite rule, refreshing any non-root URL (e.g., `/members/m001`) returns a 404 from Vercel's CDN. The rewrite rule routes all requests through `index.html`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{
    "source": "/assets/(.*)",
    "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
  }]
}
```

The `assets` cache header enables Vercel to serve Vite's content-hashed chunks with maximum caching (1 year), while the SPA rewrite ensures deep links always work.

---

## 19. Environment & Configuration

No `.env` files are required — the project uses a fully in-memory Mock API.

For production integration with a real backend, replace the `mockApi.js` exports with `axios` calls pointing to your API base URL:

```js
// Example future replacement
import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

export const membersAPI = {
  getAll: () => api.get('/members').then(r => ({ ok: true, data: r.data })),
  // ...
}
```

---

## 20. Grading Rubric Compliance

| Requirement | Implementation | File |
|-------------|---------------|------|
| Problem definition in README | Section 1 + full docs | `README.md` |
| Responsive component architecture | Mobile-first grid/flex layouts | All components |
| Redux for global UI/session state | `uiSlice`, `authSlice` | `store/slices/` |
| Mock API with full CRUD | `authAPI`, `membersAPI`, `plansAPI`, `analyticsAPI` | `src/api/mockApi.js` |
| `React.lazy` + `Suspense` | All 8 pages lazy-loaded | `router/index.jsx` |
| Global Error Boundary | Class component wrapping full tree | `components/common/ErrorBoundary.jsx` |
| `vite.config.js` with aliases | Path aliases + manual chunks | `vite.config.js` |
| Vercel deployment instructions | Step-by-step + `vercel.json` | Section 18 + `vercel.json` |
| Protected routing (Admin + Member) | 4 guard components, role-based redirect | `router/index.jsx` |
| Multi-step form + validation | 4-step wizard, per-step validation | `components/onboarding/OnboardingForm.jsx` |
| Dark/light mode + localStorage | Toggle with no FOUC | `uiSlice.js`, `ThemeToggle.jsx`, `main.jsx` |
| Recharts donut + bar chart | `PieChart` + `BarChart` | `components/charts/` |
| Real-time extend without reload | Per-row `actionLoading`, Redux patch | `membersSlice.js`, `MembersTable.jsx` |

---

## License

MIT — free for academic and commercial use.

---

*Built with care for the GymOS Capstone. Questions? Open an issue.*
