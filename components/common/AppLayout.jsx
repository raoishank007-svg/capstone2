import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  selectSidebarOpen, selectMobileSidebar,
  toggleSidebar, setMobileSidebar,
} from '@store/slices/uiSlice'
import { selectUser, selectIsAdmin, logoutThunk } from '@store/slices/authSlice'
import ToastContainer from './ToastContainer'

const adminNav = [
  { to: '/admin',      label: 'Dashboard',  icon: GridIcon },
  { to: '/members',   label: 'Members',    icon: UsersIcon },
  { to: '/onboarding',label: 'Add Member', icon: PlusIcon },
  { to: '/plans',     label: 'Plans',      icon: TagIcon },
]

const memberNav = [
  { to: '/dashboard', label: 'My Dashboard', icon: GridIcon },
]

export default function AppLayout({ children }) {
  const dispatch      = useDispatch()
  const navigate      = useNavigate()
  const user          = useSelector(selectUser)
  const isAdmin       = useSelector(selectIsAdmin)
  const sidebarOpen   = useSelector(selectSidebarOpen)
  const mobileSidebar = useSelector(selectMobileSidebar)
  const navItems      = isAdmin ? adminNav : memberNav

  const handleLogout = async () => {
    await dispatch(logoutThunk())
    navigate('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0a0a14' }}>
      {/* ── Mobile overlay ── */}
      {mobileSidebar && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => dispatch(setMobileSidebar(false))}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={[
          'fixed lg:static inset-y-0 left-0 z-30 flex flex-col',
          'transition-all duration-300 ease-in-out',
          sidebarOpen ? 'w-60' : 'w-16',
          mobileSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
        style={{
          background: 'linear-gradient(180deg, rgba(18,18,35,0.95) 0%, rgba(10,10,20,0.98) 100%)',
          borderRight: '1px solid rgba(139,92,246,0.08)',
        }}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 h-16 shrink-0 ${!sidebarOpen && 'justify-center'}`}
          style={{ borderBottom: '1px solid rgba(139,92,246,0.08)' }}
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)' }}
          >
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M3 13h2v-3h2v8h2v-5h4v5h2v-8h2v3h2" />
            </svg>
          </div>
          {sidebarOpen && (
            <span className="font-display font-bold text-lg text-white tracking-tight">
              GymOS
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin' || to === '/dashboard'}
              onClick={() => dispatch(setMobileSidebar(false))}
              className={({ isActive }) =>
                `dash-sidebar-link ${isActive ? 'active' : ''} ${!sidebarOpen && 'justify-center'}`
              }
              title={!sidebarOpen ? label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User card */}
        <div className={`p-3 ${!sidebarOpen && 'flex justify-center'}`}
          style={{ borderTop: '1px solid rgba(139,92,246,0.08)' }}
        >
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar initials={user?.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white/80 truncate">{user?.name}</p>
                <p className="text-xs text-dash-muted truncate capitalize">{user?.role}</p>
              </div>
              <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-purple-500/10 text-dash-muted hover:text-purple-400 transition-colors" title="Logout">
                <LogoutIcon className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={handleLogout} className="p-2 rounded-xl hover:bg-purple-500/10 text-dash-muted hover:text-red-400 transition-colors" title="Logout">
              <LogoutIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 shrink-0 flex items-center gap-4 px-4 lg:px-6"
          style={{
            background: 'rgba(12,12,22,0.8)',
            borderBottom: '1px solid rgba(139,92,246,0.08)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <button
            onClick={() => {
              dispatch(toggleSidebar())
              dispatch(setMobileSidebar(!mobileSidebar))
            }}
            className="p-2 rounded-xl hover:bg-purple-500/10 text-dash-muted hover:text-purple-400 transition-colors"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <div className="flex-1" />

          {/* Notifications bell */}
          <button className="relative p-2 rounded-xl hover:bg-purple-500/10 text-dash-muted hover:text-purple-400 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-500" />
          </button>

          <div className="flex items-center gap-2 pl-3 ml-1"
            style={{ borderLeft: '1px solid rgba(139,92,246,0.12)' }}
          >
            <Avatar initials={user?.avatar} size="sm" />
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-white/80">{user?.name}</p>
              <p className="text-xs text-dash-muted capitalize">{user?.role}</p>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 animate-fade-in"
          style={{
            background: 'radial-gradient(ellipse at top left, rgba(139,92,246,0.04) 0%, transparent 50%)',
          }}
        >
          {children}
        </main>
      </div>

      <ToastContainer />
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────
export function Avatar({ initials = '??', size = 'md', color }) {
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' }
  return (
    <div
      className={`${sizes[size]} rounded-lg flex items-center justify-center text-white font-semibold shrink-0 ${color || ''}`}
      style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.5) 0%, rgba(124,58,237,0.5) 100%)' }}
    >
      {initials}
    </div>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function GridIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  )
}
function UsersIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  )
}
function PlusIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  )
}
function TagIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 6h.008v.008H6V6z" />
    </svg>
  )
}
function MenuIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  )
}
function LogoutIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
    </svg>
  )
}
