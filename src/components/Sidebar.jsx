import { useCallback } from 'react'
import { STEPS } from '../data/constants'
import styles from './Sidebar.module.css'

export default function Sidebar({ currentStep, completedSteps, onNavigate }) {
  const pct = Math.round((completedSteps.size / (STEPS.length - 1)) * 100)

  const handleClick = useCallback(
    (idx) => {
      if (idx === currentStep) return
      if (idx < currentStep || completedSteps.has(STEPS[idx].id)) {
        onNavigate(idx)
      }
    },
    [currentStep, completedSteps, onNavigate]
  )

  return (
    <aside className={styles.sidebar} role="navigation" aria-label="Setup chapters">
      <div className={styles.sideRule} />

      <div className={styles.header}>
        <div className={styles.masthead}>Workflow</div>
        <div className={styles.mastheadSub}>Setup Edition</div>
        <div className={styles.issuePct}>{pct}%</div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
        <div className={styles.issueLine}>
          <span>Progress</span>
          <span>{completedSteps.size} / {STEPS.length - 1} chapters</span>
        </div>
      </div>

      <nav className={styles.chapterList}>
        <div className={styles.chapterLabel}>Contents</div>
        {STEPS.map((step, idx) => {
          const isDone     = completedSteps.has(step.id)
          const isActive   = idx === currentStep
          const isDisabled = !isDone && idx > currentStep
          const cls = [
            styles.chapterItem,
            isActive   ? styles.active    : '',
            isDone     ? styles.completed : '',
            isDisabled ? styles.disabled  : '',
          ].join(' ')

          return (
            <button
              key={step.id}
              className={cls}
              onClick={() => handleClick(idx)}
              aria-current={isActive ? 'step' : undefined}
              aria-disabled={isDisabled}
            >
              <span className={styles.chNumber}>
                {isDone ? '✓' : String(idx + 1).padStart(2, '0')}
              </span>
              <div className={styles.chBody}>
                <div className={styles.chTitle}>{step.name}</div>
                <div className={styles.chDesc}>{step.desc}</div>
              </div>
            </button>
          )
        })}
      </nav>

      <div className={styles.footer}>Workflow Inc. · 2026</div>
    </aside>
  )
}
