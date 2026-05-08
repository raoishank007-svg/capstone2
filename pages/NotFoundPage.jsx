import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in">
      <p className="text-8xl font-display font-black text-surface-100 dark:text-surface-800 mb-4 select-none">404</p>
      <h1 className="text-2xl font-display font-semibold text-surface-900 dark:text-surface-50 mb-2">Page not found</h1>
      <p className="text-surface-400 dark:text-surface-500 text-sm mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button onClick={() => navigate(-1)} className="btn-primary">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Go Back
      </button>
    </div>
  )
}
