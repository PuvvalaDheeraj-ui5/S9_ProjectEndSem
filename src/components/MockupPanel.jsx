import { INTEGRATIONS, NOTIFS } from '../data/constants'
import s from './MockupPanel.module.css'

// ─── Scene: Welcome ────────────────────────────────────────────────────────
function WelcomeScene() {
  const bars = [30, 55, 40, 70, 50, 90, 65, 85, 45, 100, 78, 95]
  return (
    <div className={s.scene}>
      {/* Metrics card */}
      <div className={s.fcard} style={{ top: '7%', left: '8%', width: 188, animationDelay: '0s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#c1440e' }} />
          <div className={s.dot} style={{ background: '#e8a020' }} />
          <div className={s.dot} style={{ background: '#2a7a4e' }} />
          <span className={s.fcardTitle}>Monthly Active</span>
        </div>
        <div className={s.fcardBody}>
          <div className={s.metricVal}>84.2k</div>
          <div className={s.metricLabel}>Users this month</div>
          <div className={s.metricDelta}>↑ 12.4%</div>
          <div className={s.miniBars}>
            {bars.map((h, i) => (
              <div
                key={i}
                className={`${s.mbar} ${i === bars.length - 1 ? s.hi : ''}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div className={s.fcard} style={{ top: '44%', left: '24%', width: 210, animationDelay: '0.1s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a5c8a' }} />
          <span className={s.fcardTitle}>Recent Activity</span>
        </div>
        <div className={s.fcardBody} style={{ padding: '8px 14px' }}>
          {[
            { c: '#2a7a4e', text: 'New workspace created', time: 'just now' },
            { c: '#2a5c8a', text: '3 integrations connected', time: '2m ago' },
            { c: '#c1440e', text: 'Report exported to PDF', time: '5m ago' },
          ].map((r, i) => (
            <div key={i} className={s.feedRow}>
              <div className={s.feedDot} style={{ background: r.c }} />
              <div>
                <div className={s.feedText}>{r.text}</div>
                <div className={s.feedTime}>{r.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Retention */}
      <div className={s.fcard} style={{ top: '12%', right: '5%', width: 136, animationDelay: '0.18s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a5c8a' }} />
          <span className={s.fcardTitle}>Retention</span>
        </div>
        <div className={s.fcardBody}>
          <div className={s.metricVal} style={{ fontSize: 24 }}>91%</div>
          <div className={s.metricLabel}>30-day avg</div>
        </div>
      </div>

      <div className={s.watermark} style={{ bottom: '5%', right: '4%', fontSize: 72, transform: 'rotate(-2deg)' }}>
        START
      </div>
    </div>
  )
}

// ─── Scene: Profile ────────────────────────────────────────────────────────
function ProfileScene({ profile }) {
  return (
    <div className={s.scene}>
      <div className={s.fcard} style={{ top: '9%', left: '10%', width: 212, animationDelay: '0s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#c1440e' }} />
          <span className={s.fcardTitle}>Your Profile</span>
        </div>
        <div className={s.fcardBody}>
          <div className={s.pcAvatar}>{profile.avatar || '🦊'}</div>
          <div className={s.pcName}>{profile.name || 'Your Name'}</div>
          <div className={s.pcRole}>{profile.role || 'Your Role'}</div>
          <div className={s.pcStats}>
            <div className={s.pstat}>
              <div className={s.pstatVal}>0</div>
              <div className={s.pstatLbl}>Projects</div>
            </div>
            <div className={s.pstat}>
              <div className={s.pstatVal}>0</div>
              <div className={s.pstatLbl}>Integrations</div>
            </div>
            <div className={s.pstat}>
              <div className={s.pstatVal}>New</div>
              <div className={s.pstatLbl}>Status</div>
            </div>
          </div>
        </div>
      </div>

      <div className={s.fcard} style={{ top: '55%', left: '20%', width: 200, animationDelay: '0.12s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a5c8a' }} />
          <span className={s.fcardTitle}>Welcome Email</span>
        </div>
        <div className={s.fcardBody}>
          <div style={{ fontSize: 10, color: 'var(--ink-light)', marginBottom: 6 }}>Ready to send</div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontStyle: 'italic', color: 'var(--ink)', lineHeight: 1.3 }}>
            "Your account is ready."
          </div>
          <div style={{ fontSize: 9, color: 'var(--ink-light)', marginTop: 8 }}>
            To: {profile.email || 'you@example.com'}
          </div>
        </div>
      </div>

      <div className={s.watermark} style={{ bottom: '4%', right: '3%', fontSize: 64 }}>
        WHO<br />ARE<br />YOU
      </div>
    </div>
  )
}

// ─── Scene: Preferences ───────────────────────────────────────────────────
function PrefsScene({ preferences }) {
  const bgMap = {
    Dark:   '#111110',
    Light:  '#ffffff',
    System: 'linear-gradient(135deg, #1a1612, #f5f0e8)',
  }

  return (
    <div className={s.scene}>
      <div className={s.fcard} style={{ top: '8%', left: '7%', width: 228, animationDelay: '0s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a7a4e' }} />
          <span className={s.fcardTitle}>Theme Preview</span>
        </div>
        <div className={s.fcardBody} style={{ padding: 0 }}>
          <div style={{
            height: 86,
            background: bgMap[preferences.theme] || bgMap.Dark,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.45s',
          }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 13,
              fontStyle: 'italic',
              color: preferences.theme === 'Dark' ? '#e8e6df' : '#1a1612',
              opacity: 0.65,
            }}>
              {preferences.theme || 'Dark'} mode
            </span>
          </div>
        </div>
      </div>

      <div className={s.fcard} style={{ top: '50%', left: '18%', width: 195, animationDelay: '0.1s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#e8a020' }} />
          <span className={s.fcardTitle}>Notifications</span>
        </div>
        <div className={s.fcardBody} style={{ padding: '8px 14px' }}>
          {NOTIFS.map((n, i) => (
            <div key={n} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 0',
              borderBottom: i < NOTIFS.length - 1 ? '1px solid #f0ece4' : 'none',
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: 1, flexShrink: 0,
                background: preferences.notifications?.includes(n) ? '#2a7a4e' : '#e0dbd2',
              }} />
              <span style={{ fontSize: 10, color: 'var(--ink-mid)' }}>{n}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={s.watermark} style={{ bottom: '4%', right: '3%', fontSize: 60, textAlign: 'right' }}>
        YOUR<br />RULES
      </div>
    </div>
  )
}

// ─── Scene: Integrations ──────────────────────────────────────────────────
function IntegScene({ integrations }) {
  return (
    <div className={s.scene}>
      <div className={s.fcard} style={{ top: '8%', left: '6%', width: 248, animationDelay: '0s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a5c8a' }} />
          <span className={s.fcardTitle}>Connected Apps</span>
        </div>
        <div className={s.fcardBody} style={{ padding: '10px 14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {INTEGRATIONS.map((tool) => (
              <span
                key={tool}
                className={`${s.integBadge} ${integrations.includes(tool) ? s.active : ''}`}
              >
                <span className={s.integDot} />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={s.fcard} style={{ top: '58%', left: '18%', width: 172, animationDelay: '0.12s' }}>
        <div className={s.fcardHeader}>
          <div className={s.dot} style={{ background: '#2a7a4e' }} />
          <span className={s.fcardTitle}>Sync Status</span>
        </div>
        <div className={s.fcardBody}>
          <div className={s.metricVal} style={{ fontSize: 22 }}>{integrations.length}</div>
          <div className={s.metricLabel}>active connections</div>
          {integrations.length > 0 && (
            <div className={s.metricDelta}>↑ Syncing now</div>
          )}
        </div>
      </div>

      <div className={s.watermark} style={{ bottom: '4%', right: '3%', fontSize: 58, textAlign: 'right' }}>
        PLUG<br />IT IN
      </div>
    </div>
  )
}

// ─── Scene: Complete ──────────────────────────────────────────────────────
function CompleteScene() {
  return (
    <div className={s.completionSplash}>
      <div className={s.completionHeadline}>ALL<br />DONE.</div>
      <div className={s.completionSub}>— Your workspace is live —</div>
    </div>
  )
}

// ─── MockupPanel ──────────────────────────────────────────────────────────
export default function MockupPanel({ stepId, animKey, profile, preferences, integrations }) {
  return (
    <section className={s.panel} aria-label="Visual preview" aria-hidden="true">
      <div className={s.topbar}>
        <span>Live Preview</span>
        <span>UI Mockup</span>
      </div>
      <div className={s.canvas}>
        <div key={`mock-${animKey}`} style={{ width: '100%', height: '100%' }}>
          {stepId === 'welcome'      && <WelcomeScene />}
          {stepId === 'profile'      && <ProfileScene profile={profile} />}
          {stepId === 'preferences'  && <PrefsScene preferences={preferences} />}
          {stepId === 'integrations' && <IntegScene integrations={integrations} />}
          {stepId === 'complete'     && <CompleteScene />}
        </div>
      </div>
    </section>
  )
}
