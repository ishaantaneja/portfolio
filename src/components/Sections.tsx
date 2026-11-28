import { useEffect, useState } from 'react'
import {
  assetUrl,
  caseStudies,
  experience,
  nav,
  otherCerts,
  otherProjects,
  profile,
  thm,
  writeupPlaceholders,
  type CaseStudy,
} from '../data/content'

function SectionHead({ n, cmd, title }: { n: string; cmd: string; title: string }) {
  return (
    <header className="shead">
      <p className="shead__cmd">
        <span className="pm">{n}</span> <span className="pc">~$</span> {cmd}
      </p>
      <h2>{title}</h2>
    </header>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <nav className={`nav${scrolled ? ' nav--solid' : ''}`} aria-label="Primary">
      <a href="#top" className="nav__brand">
        <span className="pm">&gt;</span> ishaan<span className="pc">.</span>taneja<span className="caret caret--sm" aria-hidden="true" />
      </a>
      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '[ close ]' : '[ menu ]'}
      </button>
      <ul id="nav-links" className={open ? 'is-open' : ''}>
        {nav.map((n) => (
          <li key={n.id}>
            <a href={`#${n.id}`} onClick={() => setOpen(false)}>
              <span className="pc">./</span>
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__horizon" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__kicker">
          <span className="pc">root@soc</span>:<span className="pm">~</span>$ ./profile --name &quot;{profile.name}&quot;
        </p>
        <h1 className="glitch" data-text={profile.title}>
          {profile.title}
        </h1>
        <p className="hero__sub">
          <span>{profile.subtitle[0]}</span> <span className="sep">|</span> <span className="l2">{profile.subtitle[1]}</span>
        </p>
        <p className="hero__tag">{profile.tagline}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#work">
            View Work <span aria-hidden="true">→</span>
          </a>
          <a className="btn" href="#contact">
            Contact <span aria-hidden="true">_</span>
          </a>
        </div>
        <dl className="hero__stats">
          <div>
            <dt>TryHackMe</dt>
            <dd>Ranked {thm.rank}</dd>
          </div>
          <div>
            <dt>Rooms</dt>
            <dd>{thm.rooms}</dd>
          </div>
          <div>
            <dt>SOC Level 1</dt>
            <dd>{thm.socL1Percent}% · in progress</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section">
      <SectionHead n="01" cmd="cat about.md" title="From building it to defending it" />
      <div className="about">
        <div className="about__text">
          <p>
            I started on the other side of the wall. At <strong>Bank of America</strong> I built backend services
            for banking systems, and an Unreal Engine virtual-banking prototype that earned a Global Recognition
            award for innovation.
          </p>
          <p>
            Building software taught me how systems break when nobody designs them to be defended. As AI made
            shipping features cheaper, the hard problem shifted from <em>building</em> things to <em>securing</em>{' '}
            them, so I moved to the blue team.
          </p>
          <p>
            Now I train like an analyst on shift: alert triage, phishing analysis, SIEM queries and malware triage,
            backed by <strong>CompTIA Security+</strong> and a TryHackMe ranking in the <strong>top 7%</strong>{' '}
            worldwide. I read logs the way I used to read stack traces.
          </p>
          <p className="about__before">
            <span className="pc">// before security:</span> Software Engineer, Bank of America
          </p>
        </div>
        <div className="term term--about" aria-label="Quick profile">
          <div className="term__bar">
            <span /> <span /> <span /> <em>whoami</em>
          </div>
          <pre>
            <span className="k">role</span>{'      '}SOC Analyst{'\n'}
            <span className="k">cert</span>{'      '}CompTIA Security+{'\n'}
            <span className="k">previous</span>{'  '}Software Engineer @ BofA{'\n'}
            <span className="k">focus</span>{'     '}triage · phishing · SIEM{'\n'}
            <span className="k">thm</span>{'       '}Lvl {thm.level} · {thm.points} pts{'\n'}
            <span className="k">streak</span>{'    '}best {thm.bestStreak} days
          </pre>
        </div>
      </div>
    </section>
  )
}


export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHead n="02" cmd="cat ./experience.log" title="Experience" />
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.org}-${job.role}`} className="job">
            <div className="job__when">
              <time>{job.dates}</time>
              <span>{job.location}</span>
            </div>
            <div className="job__body">
              <h3>{job.role}</h3>
              <p className="job__org">{job.org}</p>
              {job.points.length > 0 && (
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
              {job.href && (
                <a className="link job__cert" href={assetUrl(job.href)} target="_blank" rel="noopener noreferrer">
                  view certificate ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Case({ c, i }: { c: CaseStudy; i: number }) {
  return (
    <article className="case">
      <header className="case__head">
        <span className="case__id">CASE-{String(i + 1).padStart(3, '0')}</span>
        <span className="case__kind">{c.kind}</span>
      </header>
      <h3>{c.title}</h3>
      <p className="case__src">{c.source}</p>
      <dl className="case__body">
        <dt>scenario</dt>
        <dd>{c.scenario}</dd>
        <dt>approach</dt>
        <dd>{c.approach}</dd>
      </dl>
      <footer className="case__foot">
        <ul className="chips" aria-label="Tools">
          {c.tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {c.mitre && <span className="case__tag">{c.mitre}</span>}
      </footer>
    </article>
  )
}

export function Work() {
  return (
    <section id="work" className="section">
      <SectionHead n="03" cmd="ls ./cases --sort=recent" title="Projects & labs" />
      <p className="lede">
        Short case files from hands-on work: the scenario, how I approached it, and the tools involved.
      </p>
      <h3 className="subhead">
        <span className="pm">#</span> home lab
      </h3>
      <div className="cases cases--featured">
        {otherProjects.map((c, i) => (
          <Case key={c.id} c={c} i={i} />
        ))}
      </div>
      <h3 className="subhead">
        <span className="pm">#</span> tryhackme challenges
      </h3>
      <div className="cases">
        {caseStudies.map((c, i) => (
          <Case key={c.id} c={c} i={otherProjects.length + i} />
        ))}
      </div>
    </section>
  )
}

export function Certs() {
  return (
    <section id="certs" className="section">
      <SectionHead n="04" cmd="verify --certs --training" title="Certifications & training" />
      <div className="certs">
        <article className="cert cert--feature">
          {/* Badge from the existing site; swap for the official file if Ishaan supplies a new one. */}
          <img
            src={assetUrl('certs/comptia-security-plus-badge.png')}
            alt="CompTIA Security+ Certified badge"
            width={112}
            height={112}
          />
          <div>
            <p className="cert__label">certified</p>
            <h3>CompTIA Security+</h3>
            <p className="muted">Core security operations, threats, architecture and incident response.</p>
          </div>
        </article>

        <article className="cert cert--thm">
          <p className="cert__label">tryhackme</p>
          <h3>
            Ranked <span className="neon">Top 7%</span>
          </h3>
          <p className="muted">
            Global rank {thm.globalRank} · Level {thm.level} · {thm.points} points · {thm.rooms} rooms ·{' '}
            {thm.badges} badges
          </p>
          <a className="link" href={profile.links.tryhackme} target="_blank" rel="noopener noreferrer">
            tryhackme.com/p/{profile.handle} ↗
          </a>
        </article>

        <article className="cert cert--path">
          <div className="path__top">
            <div>
              <p className="cert__label">learning path · in progress</p>
              <h3>SOC Level 1</h3>
            </div>
            <span className="path__pct">{thm.socL1Percent}%</span>
          </div>
          <div
            className="bar"
            role="progressbar"
            aria-valuenow={thm.socL1Percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="SOC Level 1 progress"
          >
            <span style={{ width: `${thm.socL1Percent}%` }} />
          </div>
          <p className="muted small">{thm.socL1Rooms} rooms done · currently on Network Traffic Analysis</p>
          <ul className="chips chips--dim">
            {thm.socL1Covered.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </article>
      </div>

      <h3 className="subhead">
        <span className="pm">#</span> rare badges <span className="muted small">(% of TryHackMe users who hold it)</span>
      </h3>
      <ul className="badges">
        {thm.rareBadges.map((b) => (
          <li key={b.name}>
            <span className="badge__pct">{b.pct}</span>
            <span className="badge__name">{b.name}</span>
            <span className="badge__note">{b.note}</span>
          </li>
        ))}
      </ul>

      <h3 className="subhead">
        <span className="pm">#</span> other training
      </h3>
      <ul className="others">
        {otherCerts.map((c) => (
          <li key={c.name}>
            {c.href ? (
              <a href={assetUrl(c.href)} target="_blank" rel="noopener noreferrer" className="link">
                {c.name} ↗
              </a>
            ) : (
              <span>{c.name}</span>
            )}
            <span className="muted">{c.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Writeups() {
  return (
    <section id="writeups" className="section">
      <SectionHead n="05" cmd="tail -f ./writeups" title="Write-ups" />
      <p className="lede">Walkthroughs and incident analyses, showing how I think through an investigation.</p>
      <div className="writeups">
        {writeupPlaceholders.map((w, i) => (
          <article key={w.tag} className="wu">
            <p className="wu__meta">
              <span className="pm">post_{String(i + 1).padStart(2, '0')}</span> · {w.tag}
            </p>
            <h3>Coming soon</h3>
            <p className="muted small">{w.hint}</p>
            <p className="wu__status">
              <span className="caret caret--sm" aria-hidden="true" /> drafting
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const rows = [
    { k: 'email', v: profile.links.email, href: `mailto:${profile.links.email}` },
    { k: 'linkedin', v: 'linkedin.com/in/ishaantaneja', href: profile.links.linkedin },
    { k: 'github', v: 'github.com/ishaantaneja', href: profile.links.github },
    { k: 'tryhackme', v: `tryhackme.com/p/${profile.handle}`, href: profile.links.tryhackme },
  ]
  return (
    <section id="contact" className="section">
      <SectionHead n="06" cmd="./contact --open-channel" title="Open a channel" />
      <div className="term term--contact">
        <div className="term__bar">
          <span /> <span /> <span /> <em>contact.sh</em>
        </div>
        <div className="term__body">
          <p className="muted">
            <span className="pc">ishaan@soc</span>:<span className="pm">~</span>$ cat channels.txt
          </p>
          <ul className="contact">
            {rows.map((r) => (
              <li key={r.k}>
                <span className="contact__k">{r.k}</span>
                <span className="contact__arrow" aria-hidden="true">
                  →
                </span>
                <a
                  href={r.href}
                  {...(r.k === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="link"
                >
                  {r.v}
                </a>
              </li>
            ))}
          </ul>
          <p className="muted">
            <span className="pc">ishaan@soc</span>:<span className="pm">~</span>$ <span className="caret" aria-hidden="true" />
          </p>
        </div>
      </div>
      <p className="lede center">Hiring for a SOC role? I reply fastest on email and LinkedIn.</p>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <p>
        <span className="pm">//</span> © {new Date().getFullYear()} {profile.name} · {profile.tagline}
      </p>
      <a href="#top" className="link">
        back to top ↑
      </a>
    </footer>
  )
}
