import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import {
  fetchMemberById, updateMember, deleteMember, extendMembership,
  selectSelectedMember, selectMembersLoading, selectActionLoading,
} from '@store/slices/membersSlice'
import { addToast } from '@store/slices/uiSlice'
import { Avatar } from '@components/common/AppLayout'
import PageLoader from '@components/common/PageLoader'

function InfoBlock({ label, value, mono }) {
  return (
    <div className="py-3 border-b border-surface-100 dark:border-surface-800 last:border-0">
      <p className="text-xs font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider mb-0.5">{label}</p>
      <p className={`text-sm text-surface-900 dark:text-surface-100 font-medium ${mono ? 'font-mono' : ''}`}>{value || '—'}</p>
    </div>
  )
}

export default function MemberDetailPage() {
  const { id }     = useParams()
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const member     = useSelector(selectSelectedMember)
  const loading    = useSelector(selectMembersLoading)
  const isExtending= useSelector(selectActionLoading(id))

  const [isEditing, setIsEditing] = useState(false)
  const [editData,  setEditData]  = useState({})

  useEffect(() => { dispatch(fetchMemberById(id)) }, [dispatch, id])
  useEffect(() => { if (member) setEditData({ name: member.name, email: member.email, phone: member.phone, plan: member.plan }) }, [member])

  const handleExtend = async () => {
    const result = await dispatch(extendMembership({ id, days: 30 }))
    if (extendMembership.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: 'Membership extended by 30 days.' }))
    } else {
      dispatch(addToast({ type: 'error', message: result.payload || 'Extension failed.' }))
    }
  }

  const handleSave = async () => {
    const result = await dispatch(updateMember({ id, data: editData }))
    if (updateMember.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: 'Member updated successfully.' }))
      setIsEditing(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Permanently delete ${member.name}?`)) return
    const result = await dispatch(deleteMember(id))
    if (deleteMember.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: 'Member deleted.' }))
      navigate('/members')
    }
  }

  if (loading && !member) return <PageLoader />
  if (!member) return (
    <div className="flex items-center justify-center h-64">
      <p className="text-surface-400">Member not found.</p>
    </div>
  )

  const isExpired   = member.status === 'expired'
  const daysLeft    = Math.ceil((new Date(member.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Back */}
      <button onClick={() => navigate('/members')} className="btn-ghost -ml-2">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        All Members
      </button>

      {/* Profile card */}
      <div className="card p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Avatar initials={member.avatar} size="lg" />
            <div>
              <h1 className="text-xl font-display font-semibold text-surface-900 dark:text-surface-50">{member.name}</h1>
              <p className="text-sm text-surface-400 dark:text-surface-500">{member.email}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={isExpired ? 'badge-expired' : 'badge-active'}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isExpired ? 'bg-red-500' : 'bg-brand-500'}`} />
                  {isExpired ? 'Expired' : 'Active'}
                </span>
                <span className="text-xs text-surface-400 dark:text-surface-500">·</span>
                <span className="text-xs font-medium text-surface-500 dark:text-surface-400">
                  {member.plan} Plan
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExtend}
              disabled={isExtending}
              className={isExpired ? 'btn-primary' : 'btn-secondary'}
            >
              {isExtending
                ? <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                : <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              }
              {isExpired ? 'Renew (+30d)' : 'Extend (+30d)'}
            </button>
            <button onClick={() => setIsEditing(!isEditing)} className="btn-secondary">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
            <button onClick={handleDelete} className="btn-danger">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
              Delete
            </button>
          </div>
        </div>

        {/* Expiry banner */}
        {!isExpired && daysLeft <= 14 && (
          <div className="mt-4 px-4 py-3 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-900/20 text-sm text-yellow-700 dark:text-yellow-400">
            ⚠️ Membership expires in <strong>{daysLeft} day{daysLeft !== 1 ? 's' : ''}</strong> ({member.expiryDate})
          </div>
        )}
        {isExpired && (
          <div className="mt-4 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/20 text-sm text-red-700 dark:text-red-400">
            ❌ Membership expired on {member.expiryDate}. Renew to restore access.
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Details / Edit */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100">Member Info</h3>
            {isEditing && (
              <button onClick={handleSave} className="btn-primary text-xs px-3 py-1.5">
                Save Changes
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-3">
              {['name', 'email', 'phone'].map(field => (
                <div key={field}>
                  <label className="label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input
                    className="input"
                    value={editData[field] || ''}
                    onChange={e => setEditData(p => ({ ...p, [field]: e.target.value }))}
                  />
                </div>
              ))}
              <div>
                <label className="label">Plan</label>
                <select className="input" value={editData.plan || ''} onChange={e => setEditData(p => ({ ...p, plan: e.target.value }))}>
                  {['Standard', 'Premium', 'Elite'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
            </div>
          ) : (
            <>
              <InfoBlock label="Full Name"  value={member.name} />
              <InfoBlock label="Email"      value={member.email} />
              <InfoBlock label="Phone"      value={member.phone} />
              <InfoBlock label="Plan"       value={member.plan} />
              <InfoBlock label="Join Date"  value={member.joinDate} mono />
              <InfoBlock label="Expiry"     value={member.expiryDate} mono />
            </>
          )}
        </div>

        {/* Activity */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">Activity</h3>
          <InfoBlock label="Member ID"           value={member.id} mono />
          <InfoBlock label="Check-ins This Month" value={`${member.checkInsThisMonth} sessions`} />
          <InfoBlock label="Total Check-ins"     value={`${member.totalCheckIns} sessions`} />
          <InfoBlock label="Remaining Days"      value={isExpired ? 'Expired' : `${Math.max(0, daysLeft)} days`} />
        </div>
      </div>
    </div>
  )
}
