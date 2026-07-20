# AGENTS.md

## Pre-Commit Testing

**Always run Playwright tests before committing code.**

```bash
npm test
```

If tests fail, fix the issues before committing. Do not skip this step.

## Project Structure

- **Framework:** React 19 + Vite (not Next.js)
- **Styling:** Tailwind CSS v4 (Tailus UI-inspired design system)
- **Routing:** React Router v7
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Hosting:** cPanel (iteamtech@107.180.48.250)
- **Repo:** tim-safedairy/timsteeves.com

## Key Files

- `src/lib/data.ts` — All content (skills, experience, projects, journey)
- `src/pages/` — Page components (Home, Experience, Projects, Contact)
- `src/components/` — Reusable UI components
- `tailwind.config.ts` — Tailus-inspired design tokens
- `vite.config.ts` — Vite build config
- `playwright.config.ts` — Test config (auto-starts dev server)

## Deployment

```bash
npm run deploy    # Build + rsync to cPanel
```

## Content Updates

All site content is managed in `src/lib/data.ts`. Edit this file to update:
- Skills and expertise
- Professional journey phases
- Work experience entries
- Featured projects

No component changes needed for content updates.
