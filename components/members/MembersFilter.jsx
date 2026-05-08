import { useDispatch, useSelector } from 'react-redux'
import {
  selectSearchQuery, selectFilterStatus, selectFilterPlan,
  setSearchQuery, setFilterStatus, setFilterPlan,
} from '@store/slices/membersSlice'

export default function MembersFilter() {
  const dispatch     = useDispatch()
  const searchQuery  = useSelector(selectSearchQuery)
  const filterStatus = useSelector(selectFilterStatus)
  const filterPlan   = useSelector(selectFilterPlan)

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="search"
          value={searchQuery}
          onChange={e => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search by name, email or plan…"
          className="input pl-10 h-9 text-sm"
        />
      </div>

      {/* Status filter */}
      <select
        value={filterStatus}
        onChange={e => dispatch(setFilterStatus(e.target.value))}
        className="input h-9 text-sm w-full sm:w-36"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="expired">Expired</option>
      </select>

      {/* Plan filter */}
      <select
        value={filterPlan}
        onChange={e => dispatch(setFilterPlan(e.target.value))}
        className="input h-9 text-sm w-full sm:w-36"
      >
        <option value="all">All Plans</option>
        <option value="standard">Standard</option>
        <option value="premium">Premium</option>
        <option value="elite">Elite</option>
      </select>
    </div>
  )
}
