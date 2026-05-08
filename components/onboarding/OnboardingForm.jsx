import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createMember } from '@store/slices/membersSlice'
import { selectPlans } from '@store/slices/plansSlice'
import { addToast } from '@store/slices/uiSlice'

// ─── Validation ───────────────────────────────────────────────────────────────
const validators = {
  name:  (v) => !v.trim() ? 'Full name is required' : v.trim().length < 3 ? 'Name must be at least 3 characters' : '',
  email: (v) => !v ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address' : '',
  phone: (v) => !v ? 'Phone number is required' : !/^[\d\s\+\-\(\)]{7,15}$/.test(v) ? 'Enter a valid phone number' : '',
  plan:  (v) => !v ? 'Please select a membership plan' : '',
  emergency_name:  (v) => !v.trim() ? 'Emergency contact name is required' : '',
  emergency_phone: (v) => !v ? 'Emergency phone is required' : !/^[\d\s\+\-\(\)]{7,15}$/.test(v) ? 'Enter a valid phone number' : '',
}

const validate = (fields, data) =>
  fields.reduce((acc, f) => {
    const err = validators[f]?.(data[f]) || ''
    if (err) acc[f] = err
    return acc
  }, {})

// ─── Step config ──────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, title: 'Personal Info',  subtitle: 'Basic details about the new member' },
  { id: 2, title: 'Select Plan',    subtitle: 'Choose a membership plan' },
  { id: 3, title: 'Emergency Info', subtitle: 'Contact details for emergencies' },
  { id: 4, title: 'Review',         subtitle: 'Confirm and submit' },
]

// ─── Field component ──────────────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="form-error">{error}</p>}
    </div>
  )
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────
function Step1({ data, errors, onChange }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <Field label="Full Name" error={errors.name}>
        <input className="input" placeholder="e.g. Arjun Sharma" value={data.name} onChange={e => onChange('name', e.target.value)} />
      </Field>
      <Field label="Email Address" error={errors.email}>
        <input type="email" className="input" placeholder="arjun@example.com" value={data.email} onChange={e => onChange('email', e.target.value)} />
      </Field>
      <Field label="Phone Number" error={errors.phone}>
        <input type="tel" className="input" placeholder="+91 98765 43210" value={data.phone} onChange={e => onChange('phone', e.target.value)} />
      </Field>
      <Field label="Date of Birth" error={errors.dob}>
        <input type="date" className="input" value={data.dob} onChange={e => onChange('dob', e.target.value)} />
      </Field>
      <Field label="Gender" error={errors.gender}>
        <select className="input" value={data.gender} onChange={e => onChange('gender', e.target.value)}>
          <option value="">Select gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Non-binary</option>
          <option>Prefer not to say</option>
        </select>
      </Field>
    </div>
  )
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────
function Step2({ data, errors, onChange, plans }) {
  return (
    <div className="space-y-3 animate-slide-up">
      {errors.plan && <p className="form-error bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">{errors.plan}</p>}
      {plans.map(plan => (
        <button
          key={plan.id}
          type="button"
          onClick={() => onChange('plan', plan.name, 'planDuration', plan.duration, 'planId', plan.id)}
          className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-150 ${
            data.plan === plan.name
              ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
              : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                data.plan === plan.name ? 'border-brand-500' : 'border-surface-300 dark:border-surface-600'
              }`}>
                {data.plan === plan.name && <span className="w-2 h-2 rounded-full bg-brand-500" />}
              </span>
              <span className="font-semibold text-surface-900 dark:text-surface-100">{plan.name}</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold font-display text-surface-900 dark:text-surface-50">
                ₹{plan.price.toLocaleString()}
              </span>
              <span className="text-xs text-surface-400"> / {plan.duration}d</span>
            </div>
          </div>
          <ul className="space-y-1">
            {plan.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-xs text-surface-500 dark:text-surface-400">
                <svg className="w-3 h-3 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </button>
      ))}
    </div>
  )
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────
function Step3({ data, errors, onChange }) {
  return (
    <div className="space-y-4 animate-slide-up">
      <Field label="Emergency Contact Name" error={errors.emergency_name}>
        <input className="input" placeholder="e.g. Priya Sharma" value={data.emergency_name} onChange={e => onChange('emergency_name', e.target.value)} />
      </Field>
      <Field label="Emergency Contact Phone" error={errors.emergency_phone}>
        <input type="tel" className="input" placeholder="+91 98765 00000" value={data.emergency_phone} onChange={e => onChange('emergency_phone', e.target.value)} />
      </Field>
      <Field label="Relationship" error={errors.emergency_relation}>
        <select className="input" value={data.emergency_relation} onChange={e => onChange('emergency_relation', e.target.value)}>
          <option value="">Select relationship</option>
          <option>Parent</option>
          <option>Spouse</option>
          <option>Sibling</option>
          <option>Friend</option>
          <option>Other</option>
        </select>
      </Field>
      <Field label="Health Notes (Optional)" error="">
        <textarea
          className="input min-h-[80px] resize-none"
          placeholder="Any pre-existing conditions, allergies, or notes for trainers…"
          value={data.health_notes}
          onChange={e => onChange('health_notes', e.target.value)}
        />
      </Field>
    </div>
  )
}

// ─── Step 4 ───────────────────────────────────────────────────────────────────
function Step4({ data }) {
  const rows = [
    ['Full Name',   data.name],
    ['Email',       data.email],
    ['Phone',       data.phone],
    ['Gender',      data.gender || '—'],
    ['Plan',        data.plan ? `${data.plan} (${data.planDuration} days)` : '—'],
    ['Emergency Contact', data.emergency_name ? `${data.emergency_name} · ${data.emergency_phone}` : '—'],
  ]
  return (
    <div className="animate-slide-up space-y-4">
      <div className="card p-4 divide-y divide-surface-100 dark:divide-surface-800">
        {rows.map(([label, val]) => (
          <div key={label} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
            <span className="text-xs text-surface-400 dark:text-surface-500 uppercase tracking-wider font-medium">{label}</span>
            <span className="text-sm font-medium text-surface-900 dark:text-surface-100 text-right max-w-[60%]">{val}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-surface-400 dark:text-surface-500 text-center">
        By submitting, you confirm that all provided information is accurate.
      </p>
    </div>
  )
}

// ─── Main Form ────────────────────────────────────────────────────────────────
const INITIAL = {
  name: '', email: '', phone: '', dob: '', gender: '',
  plan: '', planDuration: 30, planId: '',
  emergency_name: '', emergency_phone: '', emergency_relation: '', health_notes: '',
}

const STEP_FIELDS = [
  ['name', 'email', 'phone'],
  ['plan'],
  ['emergency_name', 'emergency_phone'],
  [],
]

export default function OnboardingForm() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const plans     = useSelector(selectPlans)
  const [step, setStep]       = useState(1)
  const [data, setData]       = useState(INITIAL)
  const [errors, setErrors]   = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (key, val, ...extra) => {
    setData(prev => {
      const next = { ...prev, [key]: val }
      for (let i = 0; i < extra.length; i += 2) next[extra[i]] = extra[i + 1]
      return next
    })
    setErrors(prev => ({ ...prev, [key]: '' }))
  }

  const handleNext = () => {
    const errs = validate(STEP_FIELDS[step - 1], data)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep(s => s + 1)
  }

  const handleBack = () => setStep(s => s - 1)

  const handleSubmit = async () => {
    setSubmitting(true)
    const result = await dispatch(createMember(data))
    setSubmitting(false)
    if (createMember.fulfilled.match(result)) {
      dispatch(addToast({ type: 'success', message: `${data.name} enrolled successfully!` }))
      navigate('/members')
    } else {
      dispatch(addToast({ type: 'error', message: result.payload || 'Enrollment failed.' }))
    }
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress header */}
      <div className="card p-6 mb-6">
        {/* Step indicators */}
        <div className="flex items-center justify-between mb-4">
          {STEPS.map((s, idx) => (
            <div key={s.id} className="flex items-center gap-0">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step > s.id   ? 'bg-brand-500 text-white' :
                  step === s.id ? 'bg-brand-500 text-white ring-4 ring-brand-100 dark:ring-brand-900/30' :
                                  'bg-surface-100 dark:bg-surface-800 text-surface-400'
                }`}>
                  {step > s.id ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : s.id}
                </div>
                <span className={`text-xs font-medium hidden sm:block transition-colors ${step === s.id ? 'text-brand-600 dark:text-brand-400' : 'text-surface-400'}`}>
                  {s.title}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 mb-4 transition-colors duration-500 ${step > s.id ? 'bg-brand-500' : 'bg-surface-200 dark:bg-surface-700'}`} style={{ width: 'clamp(20px, 8vw, 60px)' }} />
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Form card */}
      <div className="card p-6">
        <div className="mb-6">
          <h2 className="text-lg font-display font-semibold text-surface-900 dark:text-surface-50">
            {STEPS[step - 1].title}
          </h2>
          <p className="text-sm text-surface-400 dark:text-surface-500 mt-0.5">{STEPS[step - 1].subtitle}</p>
        </div>

        {step === 1 && <Step1 data={data} errors={errors} onChange={onChange} />}
        {step === 2 && <Step2 data={data} errors={errors} onChange={onChange} plans={plans} />}
        {step === 3 && <Step3 data={data} errors={errors} onChange={onChange} />}
        {step === 4 && <Step4 data={data} />}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-surface-100 dark:border-surface-800">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className="btn-secondary disabled:opacity-30"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back
          </button>

          {step < STEPS.length ? (
            <button onClick={handleNext} className="btn-primary">
              Continue
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary">
              {submitting ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              {submitting ? 'Enrolling…' : 'Confirm Enrollment'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
