import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchMembers } from '@store/slices/membersSlice'
import { fetchPlans } from '@store/slices/plansSlice'
import MembersTable from '@components/members/MembersTable'
import MembersFilter from '@components/members/MembersFilter'

export default function MembersPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    dispatch(fetchMembers())
    dispatch(fetchPlans())
  }, [dispatch])

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="page-header mb-0">
          <h1 className="page-title">Members</h1>
          <p className="page-subtitle">Manage all gym members</p>
        </div>
        <button onClick={() => navigate('/onboarding')} className="btn-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Member
        </button>
      </div>

      {/* Filters */}
      <MembersFilter />

      {/* Table */}
      <MembersTable />
    </div>
  )
}
