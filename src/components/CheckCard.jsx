import { memo } from 'react'
import styles from './ui.module.css'

/**
 * Reusable toggleable checkbox card.
 */
const CheckCard = memo(function CheckCard({ label, selected, onToggle }) {
  return (
    <button
      type="button"
      className={`${styles.toggleCard} ${selected ? styles.on : ''}`}
      onClick={onToggle}
      aria-pressed={selected}
    >
      <span className={styles.tcBox}>{selected ? '✓' : ''}</span>
      {label}
    </button>
  )
})

export default CheckCard
