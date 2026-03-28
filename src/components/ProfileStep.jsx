import { memo } from 'react'
import { AVATARS, ROLES } from '../data/constants'
import styles from './ui.module.css'

const ProfileStep = memo(function ProfileStep({ data, onChange, errors }) {
  return (
    <div>
      <div className={styles.edTag}>Chapter I — Identity</div>

      <h1 className={styles.displayTitle}>
        Who are<br /><em>you?</em>
      </h1>

      <div className={styles.headlineRule} />

      <p className={styles.deckText}>
        Tell us about yourself so we can personalize your workspace from day one.
      </p>

      {/* Full Name */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Full Name</div>
        <input
          type="text"
          className={`${styles.input} ${errors.name ? styles.error : ''}`}
          placeholder="Ada Lovelace"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
        />
        {errors.name && <div className={styles.errText}>{errors.name}</div>}
      </div>

      {/* Work Email */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Work Email</div>
        <input
          type="email"
          className={`${styles.input} ${errors.email ? styles.error : ''}`}
          placeholder="ada@lovelace.io"
          value={data.email}
          onChange={(e) => onChange('email', e.target.value)}
        />
        {errors.email && <div className={styles.errText}>{errors.email}</div>}
      </div>

      {/* Role */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Role</div>
        <select
          className={styles.select}
          value={data.role}
          onChange={(e) => onChange('role', e.target.value)}
        >
          <option value="">Select your role…</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Avatar */}
      <div className={styles.formGroup}>
        <div className={styles.fieldLabel}>Avatar</div>
        <div className={styles.avatarStrip}>
          {AVATARS.map((a) => (
            <button
              key={a}
              type="button"
              className={`${styles.avBtn} ${data.avatar === a ? styles.on : ''}`}
              onClick={() => onChange('avatar', a)}
              aria-label={`Avatar ${a}`}
              aria-pressed={data.avatar === a}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
})

export default ProfileStep
