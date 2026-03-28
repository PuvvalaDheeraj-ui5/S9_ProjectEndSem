import { memo } from 'react'
import { THEMES, NOTIFS } from '../data/constants'
import CheckCard from './CheckCard'
import styles from './ui.module.css'

const PreferencesStep = memo(function PreferencesStep({ data, onChange }) {
  const toggleNotif = (n) => {
    const cur = data.notifications
    onChange(
      'notifications',
      cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]
    )
  }

  return (
    <div>
      <div className={styles.edTag}>Chapter II — Preferences</div>

      <h1 className={styles.displayTitle}>
        Make it<br /><em>yours.</em>
      </h1>

      <div className={styles.headlineRule} />

      <p className={styles.deckText}>
        Choose how your workspace looks and which updates you'd like to receive.
      </p>

      {/* Theme */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Theme</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {THEMES.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.toggleCard} ${data.theme === t ? styles.on : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => onChange('theme', t)}
              aria-pressed={data.theme === t}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Notifications</div>
        <div className={styles.toggleGrid}>
          {NOTIFS.map((n) => (
            <CheckCard
              key={n}
              label={n}
              selected={data.notifications.includes(n)}
              onToggle={() => toggleNotif(n)}
            />
          ))}
        </div>
      </div>

      {/* Bio */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>
          Short Bio{' '}
          <span style={{ textTransform: 'none', letterSpacing: 0, fontSize: 9 }}>
            (optional)
          </span>
        </div>
        <textarea
          className={styles.textarea}
          placeholder="What do you work on? What excites you?"
          value={data.bio}
          onChange={(e) => onChange('bio', e.target.value)}
        />
      </div>
    </div>
  )
})

export default PreferencesStep
