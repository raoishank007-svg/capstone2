export default function PageLoader({ message = 'Loading…' }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 min-h-[60vh] animate-fade-in">
      <div className="relative w-12 h-12">
        <span className="absolute inset-0 rounded-full border-2 border-surface-200 dark:border-surface-800" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-500 animate-spin" />
      </div>
      <p className="text-sm text-surface-400 dark:text-surface-500 font-medium">{message}</p>
    </div>
  )
}
