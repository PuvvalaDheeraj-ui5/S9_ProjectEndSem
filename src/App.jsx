import { useState, useCallback } from 'react'

import { STEPS } from './data/constants'
import { validateProfile } from './data/validation'

import Sidebar from './components/Sidebar'
import MockupPanel from './components/MockupPanel'
import WelcomeStep from './components/WelcomeStep'
import ProfileStep from './components/ProfileStep'
import PreferencesStep from './components/PreferencesStep'
import IntegrationsStep from './components/IntegrationsStep'
import CompleteStep from './components/CompleteStep'

import appStyles from './App.module.css'
import uiStyles from './components/ui.module.css'

// Simulates an async API save between steps
const simulateSave = () => new Promise((resolve) => setTimeout(resolve, 1300))

const LOAD_MESSAGES = {
  profile:      'Saving your profile…',
  preferences:  'Applying preferences…',
  integrations: 'Connecting integrations…',
}

export default function App() {
  // ── Navigation ──
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const [animKey, setAnimKey] = useState(0)

  // ── Async / validation ──
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // ── Form state ──
  const [profile, setProfile] = useState({
    name:   '',
    email:  '',
    role:   '',
    avatar: '🦊',
  })
  const [preferences, setPreferences] = useState({
    theme:         'Dark',
    notifications: [],
    bio:           '',
  })
  const [integrations, setIntegrations] = useState([])

  // ── Derived ──
  const stepId  = STEPS[currentStep].id
  const isFirst = currentStep === 0
  const isLast  = currentStep === STEPS.length - 1

  // ── Handlers ──
  const navigate = useCallback((idx) => {
    setCurrentStep(idx)
    setAnimKey((k) => k + 1)
    setErrors({})
  }, [])

  const updateProfile = useCallback((field, value) => {
    setProfile((p) => ({ ...p, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }, [])

  const updatePreferences = useCallback((field, value) => {
    setPreferences((p) => ({ ...p, [field]: value }))
  }, [])

  const handleNext = useCallback(async () => {
    if (stepId === 'profile') {
      const errs = validateProfile(profile)
      if (Object.keys(errs).length > 0) {
        setErrors(errs)
        return
      }
    }

    setIsLoading(true)
    await simulateSave()
    setIsLoading(false)

    setCompletedSteps((prev) => new Set([...prev, stepId]))
    setCurrentStep((s) => s + 1)
    setAnimKey((k) => k + 1)
    setErrors({})
  }, [stepId, profile])

  const handleBack = useCallback(() => {
    setCurrentStep((s) => s - 1)
    setAnimKey((k) => k + 1)
    setErrors({})
  }, [])

  const loadMessage = LOAD_MESSAGES[stepId] || 'Processing…'

  return (
    <div className={appStyles.app}>

      {/* ── Left: Step navigator ── */}
      <Sidebar
        currentStep={currentStep}
        completedSteps={completedSteps}
        onNavigate={navigate}
      />

      {/* ── Center: Form content ── */}
      <main className={appStyles.main} role="main">

        <header className={appStyles.topbar}>
          <span className={appStyles.topbarSection}>
            Onboarding / {STEPS[currentStep].name}
          </span>
          <span className={appStyles.topbarDate}>Setup Guide, 2026</span>
          <span className={appStyles.topbarCounter}>
            Step {currentStep + 1} of {STEPS.length}
          </span>
        </header>

        <div className={appStyles.stepScroll} aria-live="polite">

          {/* Async loading overlay */}
          {isLoading && (
            <div className={appStyles.loadingOverlay} role="status" aria-label="Loading">
              <div className={appStyles.spinner} />
              <div className={appStyles.loadMsg}>{loadMessage}</div>
            </div>
          )}

          {/* Step content — keyed to trigger animation on change */}
          <div key={animKey} className={appStyles.stepAnim}>
            {stepId === 'welcome' && (
              <WelcomeStep onNext={handleNext} />
            )}
            {stepId === 'profile' && (
              <ProfileStep
                data={profile}
                onChange={updateProfile}
                errors={errors}
              />
            )}
            {stepId === 'preferences' && (
              <PreferencesStep
                data={preferences}
                onChange={updatePreferences}
              />
            )}
            {stepId === 'integrations' && (
              <IntegrationsStep
                data={integrations}
                onChange={setIntegrations}
              />
            )}
            {stepId === 'complete' && (
              <CompleteStep
                profile={profile}
                preferences={preferences}
                integrations={integrations}
              />
            )}
          </div>

        </div>

        {/* Footer navigation — hidden on final step */}
        {!isLast && (
          <footer className={appStyles.footer}>
            <div>
              {!isFirst && (
                <button
                  className={uiStyles.btn}
                  onClick={handleBack}
                  disabled={isLoading}
                >
                  ← Back
                </button>
              )}
            </div>
            <div className={appStyles.footerRight}>
              {stepId !== 'welcome' && stepId !== 'profile' && (
                <button
                  className={uiStyles.skipBtn}
                  onClick={handleNext}
                  disabled={isLoading}
                >
                  Skip this step
                </button>
              )}
              {stepId !== 'welcome' && (
                <button
                  className={`${uiStyles.btn} ${uiStyles.btnPrimary}`}
                  onClick={handleNext}
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving…' : 'Continue →'}
                </button>
              )}
            </div>
          </footer>
        )}

      </main>

      {/* ── Right: Live mockup preview ── */}
      <MockupPanel
        stepId={stepId}
        animKey={animKey}
        profile={profile}
        preferences={preferences}
        integrations={integrations}
      />

    </div>
  )
}
