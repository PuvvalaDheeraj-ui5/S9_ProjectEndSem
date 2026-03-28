import { useEffect } from 'react'
import styles from './ProfileModal.module.css'
import uiStyles from './ui.module.css'

/**
 * Full-screen modal that displays the user's complete profile card.
 * Shown when "Launch Workspace" is clicked on the Complete step.
 *
 * Closes on:
 *  - OK button click
 *  - ✕ button click
 *  - Escape key
 *  - Backdrop click
 */
export default function ProfileModal({ profile, preferences, integrations, onClose }) {

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Your Profile Card"
    >
      <div className={styles.card}>

        {/* ── Header ── */}
        <div className={styles.header}>
          <div>
            <div className={styles.eyebrow}>Workspace Profile</div>
            <div className={styles.title}>
              Your <em>workspace</em><br />is ready.
            </div>
          </div>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* ── Body ── */}
        <div className={styles.body}>

          {/* Avatar + Name hero */}
          <div className={styles.hero}>
            <div className={styles.avatarCircle}>
              {profile.avatar || '🦊'}
            </div>
            <div>
              <div className={styles.fullName}>{profile.name || '—'}</div>
              <div className={styles.email}>{profile.email || '—'}</div>
              {profile.role && (
                <div className={styles.roleBadge}>{profile.role}</div>
              )}
            </div>
          </div>

          {/* Info grid: Theme + Notifications */}
          <div className={styles.infoGrid}>
            <div className={styles.infoCell}>
              <div className={styles.cellLabel}>Theme</div>
              <div className={styles.cellValue}>{preferences.theme} mode</div>
            </div>

            <div className={styles.infoCell}>
              <div className={styles.cellLabel}>Notifications</div>
              {preferences.notifications.length > 0 ? (
                preferences.notifications.map((n, i) => (
                  <div key={i} className={styles.notifRow}>
                    <span className={styles.notifDot} />
                    {n}
                  </div>
                ))
              ) : (
                <div className={styles.noneText}>None selected</div>
              )}
            </div>
          </div>

          {/* Bio — only shown if filled */}
          {preferences.bio && (
            <>
              <div className={styles.sectionLabel}>About</div>
              <div className={styles.bio}>"{preferences.bio}"</div>
            </>
          )}

          {/* Integrations */}
          <div className={styles.sectionLabel}>Connected Integrations</div>
          <div className={styles.integWrap}>
            {integrations.length > 0 ? (
              integrations.map((tool) => (
                <span key={tool} className={styles.integPill}>{tool}</span>
              ))
            ) : (
              <span className={styles.noneText}>No integrations selected</span>
            )}
          </div>

        </div>

        {/* ── Footer ── */}
        <div className={styles.footer}>
          <span className={styles.footerNote}>
            Setup complete · Workflow Inc. 2026
          </span>
          <button
            className={`${uiStyles.btn} ${uiStyles.btnPrimary}`}
            onClick={onClose}
            autoFocus
          >
            OK, Let's Go →
          </button>
        </div>

      </div>
    </div>
  )
}
