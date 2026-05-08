import { useNavigate } from 'react-router-dom'

const CheckSVG = () => <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>

const features = [
  { title: 'Member Management', desc: 'Track memberships, renewals, and attendance in one place.', icon: '👥' },
  { title: 'Revenue Analytics', desc: 'Visualize earnings with real-time charts and insights.', icon: '📊' },
  { title: 'Plan Builder', desc: 'Create and manage flexible membership plans easily.', icon: '🏷️' },
  { title: 'Smart Alerts', desc: 'Get notified before memberships expire automatically.', icon: '🔔' },
  { title: 'Check-in Tracking', desc: 'Monitor daily gym traffic and peak usage hours.', icon: '✅' },
  { title: 'Dark Mode UI', desc: 'Premium dark interface designed for daily operations.', icon: '🌙' },
]

const plans = [
  { name: 'Basic', price: 'Free', period: '', features: ['5 Members', 'Basic Dashboard', 'Email Support'], highlight: false },
  { name: 'Premium', price: '₹1,999', period: '/mo', features: ['50 Members', 'Full Analytics', 'Priority Support', 'Plan Builder', 'Export Data'], highlight: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Unlimited Members', 'API Access', 'Dedicated Support', 'Custom Branding', 'Multi-location'], highlight: false },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen" style={{ background: '#0a0a14' }}>
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top center, rgba(168,85,247,0.12) 0%, transparent 60%)' }} />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}>
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 13h2v-3h2v8h2v-5h4v5h2v-8h2v3h2"/></svg>
          </div>
          <span className="font-display font-bold text-lg text-white">GymOS</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features','Pricing','About'].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-white/50 hover:text-white/90 transition-colors">{l}</a>)}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2">Sign In</button>
          <button onClick={() => navigate('/signup')} className="dash-btn-primary text-sm py-2">Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center pt-16 pb-20 px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-purple-300 mb-8" style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          Now in Beta — Join early for free
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
          Manage your gym<br/>
          <span className="text-gradient-purple">membership effortlessly</span>
        </h1>
        <p className="text-base lg:text-lg max-w-2xl mx-auto mb-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
          GymOS is a modern membership management platform with analytics, smart alerts, and a premium dark dashboard built for gym owners.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button onClick={() => navigate('/signup')} className="dash-btn-primary px-8 py-3 text-sm">Start Free Trial</button>
          <button onClick={() => navigate('/login')} className="dash-btn-secondary px-8 py-3 text-sm">Live Demo</button>
        </div>

        {/* Dashboard preview */}
        <div className="mt-16 relative">
          <div className="absolute -inset-4 rounded-3xl" style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.1) 0%, transparent 70%)' }} />
          <div className="relative rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(139,92,246,0.15)', background: 'linear-gradient(145deg, rgba(22,22,42,0.8), rgba(10,10,20,0.9))' }}>
            <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
              <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500/60"/><span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"/><span className="w-2.5 h-2.5 rounded-full bg-green-500/60"/></div>
              <span className="text-[10px] text-white/20 ml-2">dashboard.gymos.app</span>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              {[{l:'Members',v:'25'},{l:'Active',v:'12'},{l:'Revenue',v:'₹21K'}].map((s,i) => (
                <div key={i} className="dash-card p-4 text-left">
                  <p className="text-xs text-dash-muted mb-2">{s.l}</p>
                  <p className="text-3xl font-display font-bold text-white">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-white text-center mb-4">Everything you need to run your gym</h2>
        <p className="text-center max-w-xl mx-auto mb-14" style={{ color: 'rgba(255,255,255,0.4)' }}>Powerful features designed for modern gym management.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={i} className="landing-card p-6 group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">{f.title}</h3>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-white text-center mb-4">Pricing</h2>
        <p className="text-center max-w-xl mx-auto mb-14" style={{ color: 'rgba(255,255,255,0.4)' }}>Start free, scale as you grow.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <div key={i} className={`landing-card p-6 flex flex-col ${p.highlight ? 'ring-1 ring-purple-500/40 shadow-glow-purple' : ''}`}>
              <h3 className="text-lg font-semibold text-white mb-1">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-display font-bold text-white">{p.price}</span>
                {p.period && <span className="text-sm text-dash-muted">{p.period}</span>}
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f, j) => <li key={j} className="flex items-center gap-2.5 text-sm text-white/60"><CheckSVG />{f}</li>)}
              </ul>
              <button onClick={() => navigate('/signup')} className={p.highlight ? 'dash-btn-primary w-full py-2.5' : 'dash-btn-secondary w-full py-2.5'}>
                {p.price === 'Custom' ? 'Contact Us' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-3xl mx-auto text-center landing-card p-10 lg:p-14">
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-white mb-4">Ready to modernize your gym?</h2>
          <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>Join gym owners who trust GymOS for hassle-free management.</p>
          <button onClick={() => navigate('/signup')} className="dash-btn-primary px-10 py-3">Start Free Trial</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-10 px-6 max-w-6xl mx-auto" style={{ borderTop: '1px solid rgba(139,92,246,0.08)' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}>
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 13h2v-3h2v8h2v-5h4v5h2v-8h2v3h2"/></svg>
            </div>
            <span className="text-sm font-display font-semibold text-white/60">GymOS</span>
          </div>
          <p className="text-xs text-white/25">© {new Date().getFullYear()} GymOS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy','Terms','Documentation'].map(l => <a key={l} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  )
}
