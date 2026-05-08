import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchPlans } from '@store/slices/plansSlice'
import OnboardingForm from '@components/onboarding/OnboardingForm'

export default function OnboardingPage() {
  const dispatch = useDispatch()
  useEffect(() => { dispatch(fetchPlans()) }, [dispatch])

  return (
    <div className="space-y-5">
      <div className="page-header">
        <h1 className="page-title">Enroll New Member</h1>
        <p className="page-subtitle">Complete all steps to register a new gym member</p>
      </div>
      <OnboardingForm />
    </div>
  )
}
