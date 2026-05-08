import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectUser } from '@store/slices/authSlice'
import { fetchMemberById, selectSelectedMember, extendMembership, selectActionLoading } from '@store/slices/membersSlice'
import { addToast } from '@store/slices/uiSlice'
import { Avatar } from '@components/common/AppLayout'
import PageLoader from '@components/common/PageLoader'

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-surface-100 dark:border-surface-800 last:border-0">
      <span className="text-xs font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider">{label}</span>
      <span className={`text-sm font-medium text-surface-900 dark:text-surface-100 ${mono ? 'font-mono' : ''}`}>{value}</span>
    </div>
  )
}

export default function MemberDashboard() {
  const dispatch   = useDispatch()
  const user       = useSelector(selectUser)
  const member     = useSelector(selectSelectedMember)
  const isExtending= useSelector(selectActionLoading(member?.id || ''))

  useEffect(() => {
    if (user?.memberId) dispatch(fetchMemberById(user.memberId))
  }, [dispatch, user])

  const handleExtend = async () => {
    const result = await dispatch(extendMembership({ id: member.id, days: 30 }))
    if (extendMembership.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: 'Membership extended by 30 days!' }))
    } else {
      dispatch(addToast({ type: 'error', message: result.payload || 'Extension failed.' }))
    }
  }

  if (!member) return <PageLoader message="Loading your membership…" />

  const daysLeft    = Math.ceil((new Date(member.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))
  const isExpired   = member.status === 'expired'
  const isExpiringSoon = !isExpired && daysLeft <= 14

  const progressPct = isExpired ? 0 : Math.min(100, Math.round((daysLeft / 30) * 100))

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">My Membership</h1>
        <p className="page-subtitle">Manage your GymOS membership details</p>
      </div>

      {/* Hero card */}
      <div className={`card p-6 border-2 ${isExpired ? 'border-red-200 dark:border-red-800/40' : isExpiringSoon ? 'border-yellow-200 dark:border-yellow-800/40' : 'border-brand-200 dark:border-brand-800/40'}`}>
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Avatar initials={member.avatar} size="lg" />
            <div>
              <h2 className="text-xl font-display font-semibold text-surface-900 dark:text-surface-50">{member.name}</h2>
              <p className="text-sm text-surface-400 dark:text-surface-500">{member.email}</p>
            </div>
          </div>
          <span className={isExpired ? 'badge-expired' : 'badge-active'}>
            <span className={`w-1.5 h-1.5 rounded-full ${isExpired ? 'bg-red-500' : 'bg-brand-500'}`} />
            {isExpired ? 'Expired' : 'Active'}
          </span>
        </div>

        {/* Plan badge */}
        <div className="flex items-center gap-3 mb-6">
          <div className="px-4 py-2 rounded-xl bg-brand-500 text-white text-sm font-semibold">
            {member.plan} Plan
          </div>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            {isExpired ? 'Expired on' : `${daysLeft} day${daysLeft !== 1 ? 's' : ''} remaining`}
          </p>
        </div>

        {/* Progress bar */}
        {!isExpired && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-surface-400">Membership validity</span>
              <span className="text-xs font-medium text-surface-600 dark:text-surface-400">{progressPct}%</span>
            </div>
            <div className="w-full h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${isExpiringSoon ? 'bg-yellow-500' : 'bg-brand-500'}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Warning */}
        {(isExpired || isExpiringSoon) && (
          <div className={`flex items-start gap-3 p-4 rounded-xl mb-6 ${isExpired ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40' : 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/40'}`}>
            <svg className={`w-5 h-5 shrink-0 mt-0.5 ${isExpired ? 'text-red-500' : 'text-yellow-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <div>
              <p className={`text-sm font-semibold ${isExpired ? 'text-red-700 dark:text-red-400' : 'text-yellow-700 dark:text-yellow-400'}`}>
                {isExpired ? 'Your membership has expired' : `Expiring in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}`}
              </p>
              <p className={`text-xs mt-0.5 ${isExpired ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                {isExpired ? 'Renew now to restore gym access.' : 'Extend your membership to avoid interruption.'}
              </p>
            </div>
          </div>
        )}

        {/* Extend button */}
        <button
          onClick={handleExtend}
          disabled={isExtending}
          className={`w-full h-11 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-150 active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed ${
            isExpired ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-glow' : 'btn-secondary'
          }`}
        >
          {isExtending ? (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {isExtending ? 'Processing…' : isExpired ? 'Renew Membership (+30 days)' : 'Extend Membership (+30 days)'}
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Check-ins This Month', value: member.checkInsThisMonth, suffix: 'sessions' },
          { label: 'Total Check-ins',      value: member.totalCheckIns,     suffix: 'all time' },
          { label: 'Member Since',         value: new Date(member.joinDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }), suffix: '' },
        ].map(({ label, value, suffix }) => (
          <div key={label} className="card p-4 text-center">
            <p className="text-2xl font-display font-bold text-surface-900 dark:text-surface-50">{value}</p>
            <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">{label}</p>
            {suffix && <p className="text-xs text-surface-300 dark:text-surface-600">{suffix}</p>}
          </div>
        ))}
      </div>

      {/* Membership details */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-2">Membership Details</h3>
        <div>
          <InfoRow label="Member ID"    value={member.id}          mono />
          <InfoRow label="Plan"         value={member.plan} />
          <InfoRow label="Join Date"    value={member.joinDate}    mono />
          <InfoRow label="Expiry Date"  value={member.expiryDate}  mono />
          <InfoRow label="Phone"        value={member.phone} />
          <InfoRow label="Status"       value={isExpired ? 'Expired' : 'Active'} />
        </div>
      </div>
    </div>
  )
}
