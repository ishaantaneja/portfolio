/**
 * Single source of truth for site copy.
 * TryHackMe facts verified from the public profile on 28 Nov 2026 (THM Master, /workspace/thm).
 * Do NOT mark SOC Level 1 as completed and do NOT add a resume link.
 */

export const profile = {
  name: 'Ishaan Taneja',
  handle: 'ishaan.taneja',
  title: 'SOC Analyst',
  subtitle: ['CompTIA Security+ Certified', 'Ex-Software Engineer, Bank of America'],
  tagline: 'Detect. Investigate. Respond.',
  links: {
    email: 'tanejaishaan3@gmail.com',
    linkedin: 'https://linkedin.com/in/ishaantaneja',
    github: 'https://github.com/ishaantaneja',
    tryhackme: 'https://tryhackme.com/p/ishaan.taneja',
  },
}

export const thm = {
  rank: 'Top 7%',
  globalRank: '~178.7k',
  level: 8,
  points: '7,088',
  rooms: 63,
  badges: 15,
  bestStreak: 28,
  socL1Percent: 61,
  socL1Rooms: '41 / 65',
  socL1Covered: [
    'Alert triage & reporting',
    'EDR · SIEM · SOAR',
    'Splunk & Elastic basics',
    'Pyramid of Pain',
    'Cyber & Unified Kill Chain',
    'MITRE ATT&CK',
    'Phishing analysis',
    'Wireshark',
    'Web attack, web shell & DDoS detection',
    'Windows logging',
    'Intro to malware analysis',
    'Living off the Land',
    'Threat intel (hash, IP, domain)',
  ],
  rareBadges: [
    { name: 'Malware Explorer', pct: '2%', note: 'Identified and classified malware types' },
    { name: 'Web Defender', pct: '2.3%', note: 'Detecting common web-app attacks' },
    { name: 'Phish Hunter', pct: '4.2%', note: 'Phishing Analysis room series' },
    { name: 'Defensive Toolsmith', pct: '4.7%', note: 'Essential SOC detection tools' },
    { name: 'Skilled Navigator', pct: '4.7%', note: 'Finished the Eviction challenge' },
    { name: 'SOC Apprentice', pct: '5.6%', note: 'How a SOC team operates' },
    { name: 'First scenario completed', pct: '5.9%', note: 'SOC Simulator' },
    { name: 'First Step into SOC', pct: '6.9%', note: 'Emerging threats & SOC response' },
    { name: 'First alert closed', pct: '7.5%', note: 'SOC Simulator' },
  ],
}

export type CaseStudy = {
  id: string
  title: string
  kind: string
  source: string
  scenario: string
  approach: string
  tools: string[]
  mitre?: string
  placeholder?: boolean
}

/**
 * Case studies use only the public challenge brief + skill areas practised.
 * Findings are left for Ishaan's own write-ups (no invented IOCs or numbers).
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'summit',
    title: 'Summit',
    kind: 'Challenge',
    source: 'TryHackMe · SOC Level 1',
    scenario:
      'A simulated adversary keeps getting past detections. The job: climb the Pyramid of Pain until their tooling and behaviour cost them more than they can afford.',
    approach:
      'Moved from easy-to-change indicators (hashes, IPs, domains) up to artifacts, tools and TTPs, tuning detections at each layer.',
    tools: ['Malware sandbox', 'Detection rules', 'Pyramid of Pain'],
    mitre: 'Detection engineering',
  },
  {
    id: 'eviction',
    title: 'Eviction',
    kind: 'Challenge',
    source: 'TryHackMe · SOC Level 1',
    scenario:
      'Threat intel warns that a known APT group is targeting the organisation. Before they get a foothold, map how they operate.',
    approach:
      'Used the MITRE ATT&CK Navigator to walk the group’s techniques across the kill chain and anticipate where defenders should look. Earned the Skilled Navigator badge (4.7% of users).',
    tools: ['MITRE ATT&CK Navigator', 'Threat intel'],
    mitre: 'ATT&CK mapping',
  },
  {
    id: 'greenholt',
    title: 'The Greenholt Phish',
    kind: 'Challenge',
    source: 'TryHackMe · SOC Level 1',
    scenario: 'A suspicious email lands with a customer-service team. Decide whether it is malicious and why.',
    approach:
      'Analysed headers, sender infrastructure, reply-to mismatches and the attachment, then checked reputation before writing a verdict.',
    tools: ['Email header analysis', 'File hashing', 'Threat intel lookups'],
    mitre: 'Phishing · T1566',
  },
  {
    id: 'snapped',
    title: 'Snapped Phish-ing Line',
    kind: 'Challenge',
    source: 'TryHackMe · SOC Level 1',
    scenario:
      'Several employees report suspicious emails. Probe the messages and URLs to expose the wider phishing campaign behind them.',
    approach:
      'Pivoted from individual emails to the URLs and infrastructure behind them to trace the wider campaign.',
    tools: ['PhishTool', 'URLScan.io', 'Threat intel'],
    mitre: 'Phishing · T1566',
  },
  {
    id: 'shadowtrace',
    title: 'Shadow Trace',
    kind: 'Challenge',
    source: 'TryHackMe · SOC Level 1',
    scenario: 'A suspicious file turns up on a host. Work out what it is and trace where the infection came from.',
    approach:
      'Static triage of the file, pulled out strings and indicators, then followed the trail back to its source.',
    tools: ['Malware triage', 'Strings / hashes', 'Threat intel'],
    mitre: 'Malware analysis',
  },
  {
    id: 'socsim',
    title: 'SOC Simulator: first scenario',
    kind: 'Simulation',
    source: 'TryHackMe · SOC Simulator',
    scenario:
      'A live-style alert queue in a simulated SOC: triage, investigate and close alerts with a written report, like a shift on the job.',
    approach:
      'Completed a first full scenario and closed a first alert as an L1 analyst would: true or false positive, evidence, escalation call.',
    tools: ['SIEM', 'Alert triage', 'Case reporting'],
    mitre: 'Triage & reporting',
  },
]

/** Projects carried over from the existing site (Ishaan's own content). */
export const otherProjects: CaseStudy[] = [
  {
    id: 'homelab',
    title: 'SOC Home Lab: threat detection & adversary emulation',
    kind: 'Home lab · Apr 2026',
    source: 'Personal project',
    scenario:
      'Hybrid SOC lab: Wazuh SIEM on Docker/WSL2 with Windows 11 endpoints running Sysmon.',
    approach:
      'Metasploit SYN-flood and enumeration simulations to generate alerts, then triage and playbook practice.',
    tools: ['Wazuh', 'Sysmon', 'Metasploit', 'Docker', 'WSL2'],
    mitre: 'Detection lab',
  },
]

export const writeupPlaceholders = [
  { tag: 'Room walkthrough', hint: 'e.g. a SOC Level 1 room, how you approached it and what you learned' },
  { tag: 'Incident analysis', hint: 'e.g. an alert from your home lab, start to finish' },
  { tag: 'Detection note', hint: 'e.g. a Splunk / Elastic query you wrote and why it works' },
]

export const otherCerts: { name: string; detail: string; href?: string }[] = [
  { name: 'Linux Unhatched', detail: 'Cisco' },
  { name: 'Programming with DSA', detail: 'IBM' },
  { name: 'Global Recognition: Innovation', detail: 'Bank of America' },
]

export type Experience = {
  role: string
  org: string
  dates: string
  location: string
  points: string[]
  href?: string
}

/** Roles from the existing portfolio, newest first. Copy only — nothing invented. */
export const experience: Experience[] = [
  {
    role: 'Mathematics SME',
    org: 'Codingal',
    dates: 'Jan 2025 – Present',
    location: 'Remote',
    points: [
      'Mentored 100+ students across mathematics and problem-solving tracks.',
      'Sustained a 4.8/5 teaching rating while balancing SOC upskilling.',
    ],
  },
  {
    role: 'Full-stack Developer Intern',
    org: 'EazyByts',
    dates: 'Sep 2025 – Oct 2025',
    location: 'Remote',
    points: [
      'Built a MERN fintech simulator and a high-concurrency event platform serving ~5k users.',
      'Delivered a JWT-backed CMS portfolio stack; reinforced that secure design is the scarce skill.',
    ],
  },
  {
    role: 'Sr. Tech. Associate / Backend',
    org: 'Bank of America',
    dates: 'Jun 2022 – Apr 2023',
    location: 'Hyderabad',
    points: [
      'Designed FastAPI services and contributed to the GBREG banking portal.',
      'Built an Unreal Engine virtual banking prototype — Global Recognition (Innovation).',
      'Produced OWASP-aware API documentation for internal consumers.',
    ],
  },
  {
    role: 'Teacher Assistant',
    org: 'Coding Ninjas',
    dates: 'Sep 2021 – Jan 2022',
    location: 'Remote',
    points: [
      'Supported 200+ learners in DSA with Python and SQL.',
      'Maintained a 4.7/5 learner rating.',
    ],
  },
  {
    role: 'Head of PR',
    org: 'Manipal Information Security Team',
    dates: 'AY 2020–21',
    location: 'MIT Manipal',
    href: 'certs/mist-head-of-pr-certificate.png',
    points: [],
  },
]

export const nav = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'work', label: 'work' },
  { id: 'certs', label: 'certs' },
  { id: 'writeups', label: 'write-ups' },
  { id: 'contact', label: 'contact' },
]

/** Resolve a public asset path with Vite base (GitHub Pages project site). */
export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
