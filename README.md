# Hebrew Daison A — Developer Portfolio

A modern, dark-first developer portfolio built with **React**, **TypeScript**, and **Vite**, featuring a responsive layout, dark/light theme switching, accessible project detail modals, and GitHub Pages deployment support.

## Tech Stack

- React 19 + TypeScript
- Vite
- CSS Custom Properties (Dark & Light themes)
- Lucide React Icons

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Updating Personal Details & Assets

All profile details, skills, projects, experience, education, and certificate placeholders live in a single data file:

- `src/data/portfolioData.ts`

Before publishing:

1. Verify `package.json` `"homepage"` matches your target GitHub Pages repository URL (`https://HebrewDaison2005.github.io/hebrew-daison-portfolio` or your custom repo name).
2. Place your resume PDF in `public/resume.pdf` and set `PROFILE.resumePath` to `'./resume.pdf'` in `src/data/portfolioData.ts`.
3. Replace the profile photo, project thumbnail, and certificate placeholders as real assets become ready.

## Deploying to GitHub Pages

Option A — GitHub Actions (Automatic on push to `main`):
1. Create or connect your GitHub repository and push the `main` branch.
2. In your GitHub repository settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` will build and deploy `dist/` automatically.

Option B — Manual `gh-pages` branch publish:
```bash
npm run deploy
```
