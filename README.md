<div align="center">

<img src="assets/header.svg" alt="Ishaan Taneja - SOC Analyst" width="100%" />

### 🌐 [ishaantaneja.github.io/portfolio](https://ishaantaneja.github.io/portfolio/)

![CompTIA Security+](https://img.shields.io/badge/CompTIA-Security%2B-00f0ff?style=for-the-badge&labelColor=0a0a0f)
![TryHackMe](https://img.shields.io/badge/TryHackMe-Ranked%20Top%207%25-ff2ea6?style=for-the-badge&labelColor=0a0a0f)
![React](https://img.shields.io/badge/React%2019-00f0ff?style=for-the-badge&logo=react&logoColor=00f0ff&labelColor=0a0a0f)
![TypeScript](https://img.shields.io/badge/TypeScript-ff2ea6?style=for-the-badge&logo=typescript&logoColor=ff2ea6&labelColor=0a0a0f)

</div>

My personal cybersecurity portfolio: who I am, the labs I run, the certifications I hold, and how to reach me. Built as a fast, dark, terminal-style single-page site.

<p align="center"><a href="https://ishaantaneja.github.io/portfolio/"><img src="docs/screenshot-hero.png" alt="Portfolio hero screenshot" width="85%" /></a></p>

## What is on the site

| Section | Content |
| :-- | :-- |
| **About** | From backend engineering at Bank of America to defensive security |
| **Experience** | Codingal, EazyByts, Bank of America, Coding Ninjas, Head of PR at the Manipal Information Security Team |
| **Projects and labs** | Wazuh + Sysmon home SOC lab, plus TryHackMe challenges (Summit, Eviction, The Greenholt Phish, Snapped Phish-ing Line, Shadow Trace, SOC Simulator) |
| **Certs and training** | CompTIA Security+, TryHackMe Ranked Top 7% overall, SOC Level 1 in progress (61%), rare badges |
| **Write-ups** | Placeholder cards for upcoming room walkthroughs and incident notes |
| **Contact** | Email, LinkedIn, GitHub, TryHackMe |

No resume is published on this site (it changes per application).

## Related repositories

- [**soc-home-lab**](https://github.com/ishaantaneja/soc-home-lab): case files, detection rule drafts and the phased lab roadmap
- [**comptia-security-prep**](https://github.com/ishaantaneja/comptia-security-prep): Security+ SY0-701 practice app
- [**Profile**](https://github.com/ishaantaneja)

## Tech

Vite · React 19 · TypeScript · GitHub Pages via Actions.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:5173/portfolio/
npm run build      # production build into dist/
```

Append `?noboot` to the URL to skip the boot intro while developing.

Deployment notes (base path, Pages setup, custom domain): [`docs/DEPLOY.md`](docs/DEPLOY.md).

## License

MIT, see [`LICENSE`](LICENSE).
