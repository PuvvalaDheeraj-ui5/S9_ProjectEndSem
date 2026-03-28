import { useState } from 'react'
import styles from './ui.module.css'
import completeStyles from './CompleteStep.module.css'
import ProfileModal from './ProfileModal'

/**
 * Final step — shows a summary of everything the user configured.
 * Clicking "Launch Workspace" opens the ProfileModal card.
 */
export default function CompleteStep({ profile, preferences, integrations }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className={completeStyles.layout}>
      <div className={styles.edTag}>Setup Complete</div>

      <h1 className={completeStyles.bigTitle}>
        You're<br /><em>live.</em>
      </h1>

      <div
        className={styles.headlineRule}
        style={{ width: '100%', marginBottom: 18 }}
      />

      <p className={completeStyles.body}>
        Your workspace is configured and ready. Everything is saved — update any
        of it from your account settings at any time.
      </p>

      {/* Summary chips */}
      <div className={completeStyles.chips}>
        {profile.name && (
          <span className={`${completeStyles.chip} ${completeStyles.accent}`}>
            {profile.avatar} {profile.name}
          </span>
        )}
        {profile.role && (
          <span className={completeStyles.chip}>{profile.role}</span>
        )}
        <span className={completeStyles.chip}>{preferences.theme} theme</span>
        {integrations.map((i) => (
          <span key={i} className={completeStyles.chip}>{i}</span>
        ))}
      </div>

      {/* Launch button — opens modal */}
      <button
        className={`${styles.btn} ${styles.btnPrimary}`}
        onClick={() => setShowModal(true)}
      >
        Launch Workspace →
      </button>

      {/* Profile modal — rendered in place, fixed position covers full screen */}
      {showModal && (
        <ProfileModal
          profile={profile}
          preferences={preferences}
          integrations={integrations}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
