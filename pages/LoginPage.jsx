import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginThunk, clearError, selectAuth } from '@store/slices/authSlice'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(selectAuth)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { return () => dispatch(clearError()) }, [dispatch])

  const handleSubmit = (e) => { e.preventDefault(); dispatch(loginThunk({ email, password })) }
  const fill = (e, p) => { setEmail(e); setPassword(p) }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0a0a14' }}>
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, rgba(168,85,247,0.1) 0%, transparent 60%)' }} />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}>
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 13h2v-3h2v8h2v-5h4v5h2v-8h2v3h2"/></svg>
          </div>
          <span className="font-display font-bold text-lg text-white group-hover:text-purple-300 transition-colors">GymOS</span>
        </button>
      </div>

      {/* Center form */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm animate-slide-up">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-white">Welcome back</h1>
            <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Sign in to your GymOS account</p>
          </div>

          {/* Demo credentials */}
          <div className="mb-6 p-4 rounded-xl" style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}>
            <p className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-3">Demo Accounts</p>
            <div className="space-y-2">
              {[
                { label: 'Admin', email: 'admin@gymos.com', pass: 'Admin@123' },
                { label: 'Member', email: 'member@gymos.com', pass: 'Member@123' },
              ].map(d => (
                <button key={d.label} onClick={() => fill(d.email, d.pass)}
                  className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-purple-500/10 transition-colors group">
                  <div>
                    <p className="text-xs font-medium text-white/70">{d.label}</p>
                    <p className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>{d.email} · {d.pass}</p>
                  </div>
                  <svg className="w-3.5 h-3.5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="auth-card p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm animate-slide-up" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>
                  {error}
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wider">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" className="dash-input" />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required autoComplete="current-password" className="dash-input pr-10" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                    {showPass ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    )}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="dash-btn-primary w-full py-3 mt-2">
                {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 pt-5 text-center" style={{ borderTop: '1px solid rgba(139,92,246,0.1)' }}>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Don't have an account?{' '}
                <button onClick={() => navigate('/signup')} className="text-purple-400 hover:text-purple-300 font-medium transition-colors">Sign up</button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs pb-6" style={{ color: 'rgba(255,255,255,0.15)' }}>
        GymOS · Membership Management System · {new Date().getFullYear()}
      </p>
    </div>
  )
}
