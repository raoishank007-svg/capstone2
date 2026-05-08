import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPlans, selectPlans, selectPlansLoading } from '@store/slices/plansSlice'
import PageLoader from '@components/common/PageLoader'

const CheckIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
)

const planColors = {
  Standard: { bg: 'bg-blue-50 dark:bg-blue-900/20',   border: 'border-blue-200 dark:border-blue-800/40',   text: 'text-blue-700 dark:text-blue-400',   badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
  Premium:  { bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800/40', text: 'text-purple-700 dark:text-purple-400', badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
  Elite:    { bg: 'bg-brand-50 dark:bg-brand-900/20',  border: 'border-brand-200 dark:border-brand-800/40',  text: 'text-brand-700 dark:text-brand-400',  badge: 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400' },
}

export default function PlansPage() {
  const dispatch = useDispatch()
  const plans    = useSelector(selectPlans)
  const loading  = useSelector(selectPlansLoading)

  useEffect(() => { dispatch(fetchPlans()) }, [dispatch])

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Membership Plans</h1>
        <p className="page-subtitle">Available plans and their features</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((plan, idx) => {
          const colors = planColors[plan.name] || planColors.Standard
          return (
            <div
              key={plan.id}
              className={`card p-6 border-2 ${colors.border} animate-slide-up hover:shadow-card-hover transition-shadow duration-200`}
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg ${colors.badge}`}>
                    {plan.name}
                  </span>
                  <p className="mt-3">
                    <span className={`text-3xl font-display font-bold ${colors.text}`}>₹{plan.price.toLocaleString()}</span>
                    <span className="text-sm text-surface-400 dark:text-surface-500"> / {plan.duration} days</span>
                  </p>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-surface-600 dark:text-surface-400">
                    <CheckIcon className={`w-4 h-4 shrink-0 mt-0.5 ${colors.text}`} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className={`p-3 rounded-xl ${colors.bg} text-center`}>
                <p className={`text-xs font-medium ${colors.text}`}>
                  ₹{(plan.price / plan.duration).toFixed(0)} per day
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-surface-100 dark:border-surface-800">
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100">Plan Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-100 dark:border-surface-800">
                <th className="table-head">Feature</th>
                {plans.map(p => <th key={p.id} className="table-head text-center">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {['Gym Access', 'Locker Room', 'Group Classes', 'Swimming Pool', 'Sauna', 'Personal Trainer (4x/month)', 'Nutrition Consultation', 'Guest Passes'].map(feature => (
                <tr key={feature} className="table-row">
                  <td className="table-cell text-surface-700 dark:text-surface-300">{feature}</td>
                  {plans.map(p => (
                    <td key={p.id} className="table-cell text-center">
                      {p.features.some(f => f.includes(feature) || feature.includes(f.split(' ')[0])) ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900/30">
                          <CheckIcon className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        </span>
                      ) : (
                        <span className="text-surface-300 dark:text-surface-600">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
