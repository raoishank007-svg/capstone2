export default function StatCard({ label, value, sub, icon: Icon, trend, color = 'brand' }) {
  const colorMap = {
    brand:  'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400',
    red:    'bg-red-50   dark:bg-red-900/20   text-red-600   dark:text-red-400',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
    blue:   'bg-blue-50  dark:bg-blue-900/20  text-blue-600  dark:text-blue-400',
  }

  return (
    <div className="stat-card animate-slide-up">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium px-2 py-1 rounded-lg ${trend >= 0 ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-surface-900 dark:text-surface-50 tabular-nums">{value}</p>
        <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider mt-0.5">{label}</p>
        {sub && <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">{sub}</p>}
      </div>
    </div>
  )
}
