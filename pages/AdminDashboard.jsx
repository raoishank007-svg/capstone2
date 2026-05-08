import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMembers } from '@store/slices/membersSlice'
import { fetchAnalyticsSummary } from '@store/slices/analyticsSlice'
import { selectSummary, selectAnalyticsLoading } from '@store/slices/analyticsSlice'
import { selectAllMembers } from '@store/slices/membersSlice'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

// ─── Icons ────────────────────────────────────────────────────────────────────
const UsersIcon  = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
const CheckIcon  = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
const AlertIcon  = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
const PlusIcon   = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" /></svg>
const ClockIcon  = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
const SettingsIcon = ({ className }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>

// Generate hourly execution data to mimic the reference chart
function generateHourlyData() {
  const hours = []
  for (let h = 6; h <= 23; h++) {
    const blocks = []
    const numBlocks = 3 + Math.floor(Math.random() * 3) // 3-5 blocks per hour
    for (let b = 0; b < numBlocks; b++) {
      blocks.push({
        value: 15 + Math.floor(Math.random() * 85),
        highlighted: h === 19 && b === 1, // Highlight one block like the reference
      })
    }
    hours.push({
      hour: `${String(h).padStart(2, '0')}:00`,
      blocks,
      total: blocks.reduce((s, b) => s + b.value, 0),
    })
  }
  return hours
}

// Custom heatmap-like bar chart
function ExecutionGrid({ data }) {
  const [hoveredHour, setHoveredHour] = useState(null)
  const [hoveredBlock, setHoveredBlock] = useState(null)

  return (
    <div className="dash-card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-display font-semibold text-white">Check-in Activity</h3>
          <p className="text-xs text-dash-muted mt-0.5">Last 24 hours</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="dash-btn-secondary text-xs py-1.5 px-3">
            <SettingsIcon className="w-3.5 h-3.5" />
          </button>
          <button className="dash-btn-secondary text-xs py-1.5 px-3">
            <ClockIcon className="w-3.5 h-3.5" />
            <span>Time</span>
          </button>
        </div>
      </div>

      {/* Grid visualization */}
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {data.map((hour, hi) => (
          <div key={hi} className="flex flex-col items-center gap-1 min-w-[44px]">
            <div
              className="flex flex-col gap-1 flex-1"
              onMouseEnter={() => setHoveredHour(hi)}
              onMouseLeave={() => { setHoveredHour(null); setHoveredBlock(null) }}
            >
              {hour.blocks.map((block, bi) => {
                const isHighlighted = block.highlighted
                const isHovered = hoveredHour === hi && hoveredBlock === bi
                const opacity = 0.15 + (block.value / 100) * 0.85
                return (
                  <div key={bi} className="relative">
                    {isHovered && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-purple-900/90 border border-purple-500/30 rounded-lg px-2 py-1 text-xs text-white whitespace-nowrap z-10 backdrop-blur-sm">
                        {hour.hour}
                      </div>
                    )}
                    <div
                      onMouseEnter={() => setHoveredBlock(bi)}
                      className={`w-10 rounded-md transition-all duration-200 cursor-pointer ${
                        isHighlighted
                          ? 'bg-purple-400 shadow-glow-purple h-12'
                          : 'h-8'
                      }`}
                      style={{
                        background: isHighlighted
                          ? 'linear-gradient(135deg, #c084fc 0%, #a855f7 100%)'
                          : `rgba(139,92,246,${opacity * 0.4})`,
                        boxShadow: isHovered ? '0 0 15px rgba(139,92,246,0.3)' : 'none',
                        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                      }}
                    />
                  </div>
                )
              })}
            </div>
            <span className="text-[10px] text-dash-muted mt-1">{hour.hour}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Stat counter card matching the reference design
function DashStatCard({ title, count, icon: Icon, onAdd, navigate: nav, delay = 0 }) {
  return (
    <div
      className="dash-card p-5 flex-1 min-w-[200px] animate-slide-up cursor-pointer group"
      style={{ animationDelay: `${delay}ms` }}
      onClick={nav}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.15)' }}>
            <Icon className="w-4 h-4 text-purple-400" />
          </div>
          <span className="text-sm font-medium text-white/80">{title}</span>
        </div>
        {onAdd && (
          <button
            onClick={(e) => { e.stopPropagation(); onAdd() }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 text-purple-400 border border-purple-500/20 hover:border-purple-500/40 hover:bg-purple-500/10"
          >
            <PlusIcon className="w-3 h-3" />
            Create
          </button>
        )}
      </div>
      <p className="text-4xl font-display font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors animate-count-up">
        {count}
      </p>
    </div>
  )
}

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const summary  = useSelector(selectSummary)
  const loading  = useSelector(selectAnalyticsLoading)
  const members  = useSelector(selectAllMembers)
  const [hourlyData] = useState(() => generateHourlyData())

  useEffect(() => {
    dispatch(fetchMembers())
    dispatch(fetchAnalyticsSummary())
  }, [dispatch])

  if (loading && !summary) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-dash-muted">Loading dashboard…</p>
        </div>
      </div>
    )
  }

  const expiringSoon = members.filter(m => {
    if (m.status !== 'active') return false
    const diff = (new Date(m.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    return diff <= 14 && diff >= 0
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">GymOS Dashboard</h1>
          <p className="text-sm text-dash-muted mt-0.5">Manage your gym with zero hassle.</p>
        </div>
        <button
          onClick={() => navigate('/onboarding')}
          className="dash-btn-primary"
        >
          <PlusIcon className="w-4 h-4" />
          Add Member
        </button>
      </div>

      {/* Execution / Activity Grid */}
      <ExecutionGrid data={hourlyData} />

      {/* Stat cards row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashStatCard
          title="Members"
          count={summary?.total ?? 0}
          icon={UsersIcon}
          onAdd={() => navigate('/onboarding')}
          navigate={() => navigate('/members')}
          delay={0}
        />
        <DashStatCard
          title="Active"
          count={summary?.active ?? 0}
          icon={CheckIcon}
          navigate={() => navigate('/members')}
          delay={100}
        />
        <DashStatCard
          title="Expiring"
          count={expiringSoon.length}
          icon={AlertIcon}
          navigate={() => navigate('/members')}
          delay={200}
        />
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Bar Chart */}
        <div className="dash-card p-5">
          <h3 className="text-sm font-semibold text-white/90 mb-4">Monthly Revenue Breakdown</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { plan: 'Standard', revenue: members.filter(m => m.plan === 'Standard' && m.status === 'active').length * 999 },
                { plan: 'Premium',  revenue: members.filter(m => m.plan === 'Premium' && m.status === 'active').length * 1999 },
                { plan: 'Elite',    revenue: members.filter(m => m.plan === 'Elite' && m.status === 'active').length * 3499 },
              ]} barSize={32}>
                <XAxis
                  dataKey="plan"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64648a' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64648a' }}
                  width={40}
                  tickFormatter={v => `₹${(v/1000).toFixed(0)}K`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null
                    return (
                      <div className="bg-dash-card border border-purple-500/20 rounded-xl px-4 py-2.5 shadow-lg text-sm backdrop-blur-sm">
                        <p className="font-semibold text-white mb-1">{label}</p>
                        <p className="text-purple-300">₹{payload[0].value.toLocaleString('en-IN')}</p>
                      </div>
                    )
                  }}
                  cursor={{ fill: 'rgba(139,92,246,0.06)', radius: 4 }}
                />
                <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                  {[0, 1, 2].map(i => (
                    <Cell key={i} fill={['rgba(139,92,246,0.3)', 'rgba(139,92,246,0.5)', 'rgba(168,85,247,0.7)'][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Members */}
        <div className="dash-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/90">Recent Members</h3>
            <button
              onClick={() => navigate('/members')}
              className="text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              View all →
            </button>
          </div>
          <div className="space-y-2">
            {[...members].sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate)).slice(0, 5).map(m => (
              <div
                key={m.id}
                onClick={() => navigate(`/members/${m.id}`)}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-500/5 cursor-pointer transition-all duration-200 group border border-transparent hover:border-purple-500/10"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-xs font-semibold text-purple-300 shrink-0">
                  {m.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/90 truncate group-hover:text-purple-300 transition-colors">{m.name}</p>
                  <p className="text-xs text-dash-muted">{m.plan} · Joined {new Date(m.joinDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                  m.status === 'active'
                    ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                    : 'bg-red-500/15 text-red-400 border border-red-500/20'
                }`}>
                  {m.status === 'active' ? 'Active' : 'Expired'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
