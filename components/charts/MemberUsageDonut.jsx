import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { fetchMemberUsage, selectMemberUsage } from '@store/slices/analyticsSlice'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl px-4 py-2.5 shadow-lg text-sm">
      <p className="font-medium text-surface-900 dark:text-surface-100">{payload[0].name}</p>
      <p className="text-surface-500 dark:text-surface-400">{payload[0].value} members</p>
    </div>
  )
}

const CustomLegend = ({ payload }) => (
  <div className="flex justify-center gap-6 mt-2">
    {payload.map((entry) => (
      <div key={entry.value} className="flex items-center gap-2 text-xs text-surface-600 dark:text-surface-400">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: entry.color }} />
        {entry.value}
      </div>
    ))}
  </div>
)

export default function MemberUsageDonut() {
  const dispatch = useDispatch()
  const usage    = useSelector(selectMemberUsage)

  useEffect(() => { dispatch(fetchMemberUsage()) }, [dispatch])

  const total = usage.reduce((s, d) => s + d.value, 0)

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-4">Member Status</h3>
      <div className="relative h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={usage}
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {usage.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Centre label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ paddingBottom: '20px' }}>
          <div className="text-center">
            <p className="text-2xl font-display font-bold text-surface-900 dark:text-surface-50">{total}</p>
            <p className="text-xs text-surface-400 dark:text-surface-500">Total</p>
          </div>
        </div>
      </div>
    </div>
  )
}
