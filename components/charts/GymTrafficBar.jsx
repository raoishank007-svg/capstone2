import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { fetchTrafficData, selectTraffic } from '@store/slices/analyticsSlice'
import { selectIsDark } from '@store/slices/uiSlice'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="font-semibold text-surface-900 dark:text-surface-100 mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} className="flex items-center gap-2 text-surface-600 dark:text-surface-400">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="capitalize">{p.name}:</span>
          <span className="font-medium text-surface-900 dark:text-surface-100">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function GymTrafficBar() {
  const dispatch = useDispatch()
  const traffic  = useSelector(selectTraffic)
  const isDark   = useSelector(selectIsDark)

  useEffect(() => { dispatch(fetchTrafficData()) }, [dispatch])

  const axisColor = isDark ? '#52525b' : '#d4d4d8'
  const textColor = isDark ? '#a1a1aa' : '#71717a'

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-4">Weekly Gym Traffic</h3>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={traffic} barSize={8} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke={axisColor} vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: textColor }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: textColor }}
              width={28}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', radius: 4 }} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', color: textColor, paddingTop: '12px' }}
            />
            <Bar dataKey="morning"   name="Morning"   fill="#22c55e" radius={[3, 3, 0, 0]} />
            <Bar dataKey="afternoon" name="Afternoon" fill="#86efac" radius={[3, 3, 0, 0]} />
            <Bar dataKey="evening"   name="Evening"   fill="#4ade80" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
