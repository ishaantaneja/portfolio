# Deploying the portfolio

(Moved here from the main README so the README can lead with the live site.)

Static site, cyberpunk terminal aesthetic, deployed on **GitHub Pages** at:

`https://ishaantaneja.github.io/portfolio/`

The previous project URL, `https://ishaantaneja.github.io/cybersec_portfolio/`, is retired. The earlier October 2025 JavaScript portfolio lives in [`ishaantaneja/portfolio-legacy`](https://github.com/ishaantaneja/portfolio-legacy) and is not this site.

## Stack

- Vite + React 19 + TypeScript
- Self-hosted fonts and plain CSS (no Tailwind)

## Local development

```bash
npm ci
npm run dev
```

The dev server serves the site at `http://localhost:5173/portfolio/`. Append `?noboot` to skip the boot intro.

Production build:

```bash
npm run build
npm run preview
```

`bun install` / `bun run build` also work if you prefer Bun.

## GitHub Pages deploy (`ishaantaneja/portfolio`)

Vite `base` is set to `/portfolio/` in `vite.config.ts` so asset URLs work on this **project** Pages site.

### Option A — Push source + GitHub Actions (recommended)

1. This repo is `ishaantaneja/portfolio`.
2. Commit and push to `main`.
3. Enable **GitHub Pages** → Source: **GitHub Actions**.
4. Use the included `.github/workflows/deploy.yml`, push, and wait for the workflow.

If you do not have a lockfile yet, use `npm install` instead of `npm ci` in the workflow once, commit `package-lock.json`, then switch back to `npm ci`.

### Option B — Upload `dist/` manually

1. Repo **Settings → Pages → Deploy from a branch**.
2. Publish the contents of `dist/` (e.g. via `gh-pages` branch), **or** use Actions as above.
3. Site URL: `https://ishaantaneja.github.io/portfolio/`

### Custom domain or user site (`ishaantaneja.github.io`)

If you deploy to a **user/organization** site root or a custom domain at the site root, change:

```ts
// vite.config.ts
base: "/",
```

Rebuild, then point DNS / Pages custom domain as usual. Keep `base: "/portfolio/"` for the project repo named `portfolio`.

## License and source

```bash
git clone https://github.com/ishaantaneja/portfolio.git
cd portfolio
npm ci
npm run build
```

Do **not** commit `node_modules/`. Commit `dist/` only if you deliberately want branch-based static hosting without Actions; otherwise prefer building in CI.
