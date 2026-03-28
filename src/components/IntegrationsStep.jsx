import { memo } from 'react'
import { INTEGRATIONS } from '../data/constants'
import CheckCard from './CheckCard'
import styles from './ui.module.css'

const IntegrationsStep = memo(function IntegrationsStep({ data, onChange }) {
  const toggle = (tool) => {
    onChange(
      data.includes(tool)
        ? data.filter((x) => x !== tool)
        : [...data, tool]
    )
  }

  return (
    <div>
      <div className={styles.edTag}>Chapter III — Connections</div>

      <h1 className={styles.displayTitle}>
        Plug in<br /><em>your stack.</em>
      </h1>

      <div className={styles.headlineRule} />

      <p className={styles.deckText}>
        Select the tools you already use. Connections can be changed at any time
        from your settings.
      </p>

      <div className={styles.toggleGrid}>
        {INTEGRATIONS.map((tool) => (
          <CheckCard
            key={tool}
            label={tool}
            selected={data.includes(tool)}
            onToggle={() => toggle(tool)}
          />
        ))}
      </div>
    </div>
  )
})

export default IntegrationsStep
