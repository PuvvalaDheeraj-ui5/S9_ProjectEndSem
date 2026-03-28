import styles from './ui.module.css'

export default function WelcomeStep({ onNext }) {
  return (
    <div>
      <div className={styles.edTag}>Setup Guide — Vol. 01</div>

      <h1 className={styles.displayTitle}>
        Begin<br />your <em>journey.</em>
      </h1>

      <div className={styles.headlineRule} />

      <p className={styles.deckText}>
        A short, structured setup covering your identity, workspace preferences,
        and integrations. The whole thing takes about three minutes.
      </p>

      <button
        className={`${styles.btn} ${styles.btnPrimary}`}
        onClick={onNext}
      >
        Start Setup →
      </button>
    </div>
  )
}
