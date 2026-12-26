# Nimisha Sonare | Portfolio

Personal portfolio for [nimi-codes-26.github.io](https://nimi-codes-26.github.io/),
built with React, TypeScript, and Vite. The implementation uses Framer Motion,
GSAP/ScrollTrigger, Lucide React, a lightweight Canvas background, and Tailwind
CSS 4 alongside a semantic custom CSS design system.

## Development

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```sh
npm install
npm run dev
```

Available checks and builds:

- `npm run lint` — Biome lint for `src/`
- `npm run check` — TypeScript project check
- `npm run build` — type-check and production build to `dist/`
- `npm run preview` — preview the production build locally

## Structure

- `src/components/layout/` — site shell, navigation, ambient canvas, cursor,
  and footer
- `src/components/sections/` — responsive portfolio sections
- `src/components/ui/` — shared interface components
- `src/data/portfolio.ts` — resume-backed content and verified destinations
- `src/styles/index.css` — theme tokens, responsive layout, and motion styles
- `public/assets/Nimisha-Sonare-Resume.pdf` — supplied resume and download
- `public/assets/profile.jpg` — supplied portrait

## Content and remaining inputs

The resume is the source of truth for professional facts. The site uses the
supplied portrait and links the real resume. Project graphics are original
abstract CSS compositions, explicitly not product screenshots; individual
project repository/demo links are intentionally omitted. Certifications use a
typography-based list without preview or verification links. No additional
project, design, or certificate assets are required. The design section shows
a non-clickable placeholder until the actual external portfolio URL is
confirmed.

Contact uses a direct `mailto:` link to the resume-verified email address.
There is no contact form or hosted submission service.

See [PORTFOLIO_BRIEF.md](./PORTFOLIO_BRIEF.md),
[IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md), and
[DEVELOPMENT_CHECKLIST.md](./DEVELOPMENT_CHECKLIST.md) for the specification,
delivery status, and outstanding owner inputs.

## GitHub Pages

Vite uses `base: '/'` for the root-domain site. The workflow in
`.github/workflows/deploy.yml` builds and deploys `dist/` when changes reach
`main`. In the repository's **Settings → Pages**, select **GitHub Actions** as
the build and deployment source if it is not already configured. The workflow
publishes `dist/` through the GitHub Pages artifact and deployment actions.
Treat the site as live only after the latest `main` workflow succeeds and the
public URL loads successfully.
