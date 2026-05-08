import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // In production, send to Sentry / LogRocket etc.
    console.error('[ErrorBoundary]', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    window.location.href = '/'
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center animate-fade-in">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-display font-semibold text-surface-900 dark:text-surface-50 mb-2">
            Something went wrong
          </h1>
          <p className="text-surface-500 dark:text-surface-400 text-sm mb-6 leading-relaxed">
            An unexpected error occurred. Our team has been notified. Please try refreshing the page.
          </p>

          {/* Error details in dev */}
          {import.meta.env.DEV && this.state.error && (
            <details className="mb-6 text-left bg-surface-100 dark:bg-surface-800 rounded-xl p-4 text-xs font-mono text-red-600 dark:text-red-400">
              <summary className="cursor-pointer font-sans text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                Error details (dev only)
              </summary>
              <p className="mt-2 whitespace-pre-wrap break-all">{this.state.error.toString()}</p>
              {this.state.errorInfo && (
                <p className="mt-2 whitespace-pre-wrap break-all text-surface-500">
                  {this.state.errorInfo.componentStack}
                </p>
              )}
            </details>
          )}

          <div className="flex gap-3 justify-center">
            <button
              onClick={this.handleReset}
              className="btn-primary"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go to Home
            </button>
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary"
            >
              Reload Page
            </button>
          </div>
        </div>
      </div>
    )
  }
}
