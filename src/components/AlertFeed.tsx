import { useEffect, useRef, useState } from 'react'

type Alert = { t: string; sev: 'low' | 'med' | 'high' | 'info'; msg: string }

const POOL: Omit<Alert, 't'>[] = [
  { sev: 'info', msg: 'SIEM  ingest  sourcetype=WinEventLog' },
  { sev: 'low', msg: 'EDR   telemetry  host=WKST-104' },
  { sev: 'med', msg: 'AUTH  4625 x7  user=svc_backup' },
  { sev: 'info', msg: 'TI    hash lookup  verdict=clean' },
  { sev: 'high', msg: 'MAIL  phish reported  url=defang[.]io' },
  { sev: 'low', msg: 'NET   dns  query=cdn-update[.]xyz' },
  { sev: 'med', msg: 'PROC  certutil -urlcache  (LOTL)' },
  { sev: 'info', msg: 'TRIAGE  ticket #4821 assigned' },
  { sev: 'low', msg: 'WEB   404 burst  src=10.0.12.41' },
  { sev: 'med', msg: 'IDS   T1046 network scan  /24' },
  { sev: 'info', msg: 'CASE  #4821 closed  FP=false' },
  { sev: 'high', msg: 'EDR   isolate  host=WKST-104' },
  { sev: 'info', msg: 'IR    notes updated  evidence=ok' },
  { sev: 'low', msg: 'WEB   POST /upload.php  ua=curl' },
]

function stamp(d = new Date()) {
  return d.toTimeString().slice(0, 8)
}

/** Decorative, aria-hidden. Static when prefers-reduced-motion. */
export function AlertFeed() {
  const idx = useRef(6)
  const [rows, setRows] = useState<Alert[]>(() => {
    const now = Date.now()
    return POOL.slice(0, 6).map((a, i) => ({ ...a, t: stamp(new Date(now - (6 - i) * 7000)) }))
  })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      const next = POOL[idx.current % POOL.length]
      idx.current += 1
      setRows((r) => [...r.slice(-7), { ...next, t: stamp() }])
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <aside className="feed" aria-hidden="true">
      <div className="feed__head">
        <span className="dot-live" /> live_alerts.log
      </div>
      <ul>
        {rows.map((r, i) => (
          <li key={`${r.t}-${i}-${r.msg}`} className={`sev-${r.sev}`}>
            <time>{r.t}</time>
            <span className="sev">{r.sev.toUpperCase()}</span>
            <span className="msg">{r.msg}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
