import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  selectFilteredMembers, selectMembersLoading, selectActionLoading,
  deleteMember, extendMembership,
} from '@store/slices/membersSlice'
import { addToast } from '@store/slices/uiSlice'
import { Avatar } from '@components/common/AppLayout'

function StatusBadge({ status }) {
  if (status === 'active')  return <span className="badge-active"><span className="w-1.5 h-1.5 rounded-full bg-brand-500" />Active</span>
  if (status === 'expired') return <span className="badge-expired"><span className="w-1.5 h-1.5 rounded-full bg-red-500" />Expired</span>
  return <span className="badge-pending">Pending</span>
}

function ExtendButton({ member }) {
  const dispatch  = useDispatch()
  const isLoading = useSelector(selectActionLoading(member.id))

  const handleExtend = async () => {
    const result = await dispatch(extendMembership({ id: member.id, days: 30 }))
    if (extendMembership.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: `${member.name}'s membership extended by 30 days.` }))
    } else {
      dispatch(addToast({ type: 'error', message: result.payload || 'Extension failed.' }))
    }
  }

  return (
    <button
      onClick={handleExtend}
      disabled={isLoading}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed
        ${member.status === 'expired'
          ? 'bg-brand-500 hover:bg-brand-600 text-white'
          : 'bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300'
        }`}
    >
      {isLoading ? (
        <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )}
      {member.status === 'expired' ? 'Renew' : 'Extend'}
    </button>
  )
}

export default function MembersTable() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const members   = useSelector(selectFilteredMembers)
  const loading   = useSelector(selectMembersLoading)

  const handleDelete = async (member) => {
    if (!window.confirm(`Delete ${member.name}? This cannot be undone.`)) return
    const result = await dispatch(deleteMember(member.id))
    if (deleteMember.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: `${member.name} removed.` }))
    }
  }

  if (loading && !members.length) {
    return (
      <div className="card overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3.5 border-b border-surface-100 dark:border-surface-800">
            <div className="w-8 h-8 rounded-lg bg-surface-200 dark:bg-surface-800 animate-pulse-soft" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-36 bg-surface-200 dark:bg-surface-800 rounded animate-pulse-soft" />
              <div className="h-2.5 w-48 bg-surface-100 dark:bg-surface-700 rounded animate-pulse-soft" />
            </div>
            <div className="h-5 w-14 bg-surface-200 dark:bg-surface-800 rounded-full animate-pulse-soft" />
          </div>
        ))}
      </div>
    )
  }

  if (!members.length) {
    return (
      <div className="card flex flex-col items-center justify-center py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-surface-700 dark:text-surface-300">No members found</p>
        <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-surface-100 dark:border-surface-800">
            <tr>
              <th className="table-head">Member</th>
              <th className="table-head hidden md:table-cell">Plan</th>
              <th className="table-head hidden sm:table-cell">Status</th>
              <th className="table-head hidden lg:table-cell">Expiry</th>
              <th className="table-head hidden lg:table-cell">Check-ins</th>
              <th className="table-head text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, idx) => (
              <tr
                key={member.id}
                className="table-row animate-slide-up"
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                {/* Member */}
                <td className="table-cell">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate(`/members/${member.id}`)}
                  >
                    <Avatar initials={member.avatar} size="sm" />
                    <div>
                      <p className="font-medium text-surface-900 dark:text-surface-100 text-sm hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                        {member.name}
                      </p>
                      <p className="text-xs text-surface-400 dark:text-surface-500">{member.email}</p>
                    </div>
                  </div>
                </td>

                {/* Plan */}
                <td className="table-cell hidden md:table-cell">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300">
                    {member.plan}
                  </span>
                </td>

                {/* Status */}
                <td className="table-cell hidden sm:table-cell">
                  <StatusBadge status={member.status} />
                </td>

                {/* Expiry */}
                <td className="table-cell hidden lg:table-cell font-mono text-xs">
                  {member.expiryDate}
                </td>

                {/* Check-ins */}
                <td className="table-cell hidden lg:table-cell">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-surface-700 dark:text-surface-300">{member.checkInsThisMonth}</span>
                    <span className="text-xs text-surface-400">/ mo</span>
                  </div>
                </td>

                {/* Actions */}
                <td className="table-cell">
                  <div className="flex items-center justify-end gap-2">
                    <ExtendButton member={member} />
                    <button
                      onClick={() => navigate(`/members/${member.id}`)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors"
                      title="View details"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(member)}
                      className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-surface-400 hover:text-red-500 transition-colors"
                      title="Delete member"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-surface-100 dark:border-surface-800 flex items-center justify-between">
        <p className="text-xs text-surface-400 dark:text-surface-500">
          Showing <span className="font-medium text-surface-700 dark:text-surface-300">{members.length}</span> member{members.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  )
}
