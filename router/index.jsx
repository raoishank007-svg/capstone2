import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated, selectIsAdmin } from '@store/slices/authSlice'
import AppLayout from '@components/common/AppLayout'
import PageLoader from '@components/common/PageLoader'

// ─── Lazy Pages ───────────────────────────────────────────────────────────────
const LandingPage        = lazy(() => import('@pages/LandingPage'))
const LoginPage          = lazy(() => import('@pages/LoginPage'))
const SignUpPage         = lazy(() => import('@pages/SignUpPage'))
const AdminDashboard     = lazy(() => import('@pages/AdminDashboard'))
const MemberDashboard    = lazy(() => import('@pages/MemberDashboard'))
const MembersPage        = lazy(() => import('@pages/MembersPage'))
const MemberDetailPage   = lazy(() => import('@pages/MemberDetailPage'))
const OnboardingPage     = lazy(() => import('@pages/OnboardingPage'))
const PlansPage          = lazy(() => import('@pages/PlansPage'))
const NotFoundPage       = lazy(() => import('@pages/NotFoundPage'))

// ─── Route Guards ─────────────────────────────────────────────────────────────
function RequireAuth({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function RequireAdmin({ children }) {
  const isAdmin = useSelector(selectIsAdmin)
  if (!isAdmin) return <Navigate to="/dashboard" replace />
  return children
}

function RequireMember({ children }) {
  const isAdmin = useSelector(selectIsAdmin)
  if (isAdmin) return <Navigate to="/admin" replace />
  return children
}

function GuestOnly({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isAdmin         = useSelector(selectIsAdmin)
  if (isAuthenticated) return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />
  return children
}

// ─── Suspense Wrapper ─────────────────────────────────────────────────────────
function Lazy({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

// ─── Router ───────────────────────────────────────────────────────────────────
const router = createBrowserRouter([
  // Landing page (public)
  {
    path: '/',
    element: (
      <Lazy><LandingPage /></Lazy>
    ),
  },
  // Auth pages (guest only)
  {
    path: '/login',
    element: (
      <GuestOnly>
        <Lazy><LoginPage /></Lazy>
      </GuestOnly>
    ),
  },
  {
    path: '/signup',
    element: (
      <GuestOnly>
        <Lazy><SignUpPage /></Lazy>
      </GuestOnly>
    ),
  },
  // Authenticated app
  {
    path: '/app',
    element: (
      <RequireAuth>
        <AppLayout>
          <Outlet />
        </AppLayout>
      </RequireAuth>
    ),
    children: [
      { index: true, element: <RoleRedirect /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireAdmin>
            <Lazy><AdminDashboard /></Lazy>
          </RequireAdmin>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '/members',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireAdmin>
            <Lazy><MembersPage /></Lazy>
          </RequireAdmin>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '/members/:id',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireAdmin>
            <Lazy><MemberDetailPage /></Lazy>
          </RequireAdmin>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '/onboarding',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireAdmin>
            <Lazy><OnboardingPage /></Lazy>
          </RequireAdmin>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '/plans',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireAdmin>
            <Lazy><PlansPage /></Lazy>
          </RequireAdmin>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <RequireAuth>
        <AppLayout>
          <RequireMember>
            <Lazy><MemberDashboard /></Lazy>
          </RequireMember>
        </AppLayout>
      </RequireAuth>
    ),
  },
  {
    path: '*',
    element: <Lazy><NotFoundPage /></Lazy>,
  },
])

function RoleRedirect() {
  const isAdmin = useSelector(selectIsAdmin)
  return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />
}

export default function AppRouter() {
  return <RouterProvider router={router} />
}
