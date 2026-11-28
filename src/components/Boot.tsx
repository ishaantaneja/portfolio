import { useEffect, useState } from 'react'

const LINES = [
  '[ OK ] mounting /dev/soc0',
  '[ OK ] loading detection rules ........ 1,024',
  '[ OK ] siem pipeline ............... online',
  '[ OK ] edr telemetry ............... streaming',
  '[ OK ] threat intel feeds .......... synced',
  '> whoami',
  'ishaan.taneja  ::  soc analyst',
]

const KEY = 'it-boot-seen'

export function shouldBoot() {
  if (typeof window === 'undefined') return false
  if (new URLSearchParams(location.search).has('noboot')) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return false
  }
}

export function Boot({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    const timers: number[] = []
    LINES.forEach((_, i) => timers.push(window.setTimeout(() => setShown(i + 1), 160 + i * 210)))
    timers.push(window.setTimeout(() => setLeaving(true), 160 + LINES.length * 210 + 450))
    timers.push(window.setTimeout(onDone, 160 + LINES.length * 210 + 900))
    const skip = () => {
      setLeaving(true)
      window.setTimeout(onDone, 250)
    }
    window.addEventListener('keydown', skip, { once: true })
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skip)
    }
  }, [onDone])

  return (
    <div
      className={`boot${leaving ? ' boot--out' : ''}`}
      role="dialog"
      aria-label="Intro animation"
      onClick={() => {
        setLeaving(true)
        window.setTimeout(onDone, 250)
      }}
    >
      <div className="boot__win">
        <div className="boot__bar">
          <span />
          <span />
          <span />
          <em>soc-terminal :: boot</em>
        </div>
        <pre className="boot__log" aria-live="polite">
          {LINES.slice(0, shown).map((l, i) => (
            <div key={i} className={l.startsWith('>') ? 'boot__cmd' : i === LINES.length - 1 ? 'boot__me' : ''}>
              {l.startsWith('[ OK ]') ? (
                <>
                  <b>[ OK ]</b>
                  {l.slice(6)}
                </>
              ) : (
                l
              )}
            </div>
          ))}
          <span className="caret" aria-hidden="true" />
        </pre>
      </div>
      <button className="boot__skip" onClick={(e) => { e.stopPropagation(); setLeaving(true); window.setTimeout(onDone, 250) }} autoFocus>
        skip intro ⏎
      </button>
    </div>
  )
}
