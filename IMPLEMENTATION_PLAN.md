# Implementation plan

This plan turns the complete design brief and its later owner-decision
addenda in `PORTFOLIO_BRIEF.md` into a finished front-end implementation.
The resume is the source of truth for professional facts.

## Delivery status

The responsive portfolio experience is implemented. TypeScript checking,
Biome lint, and the Vite production build pass. The production build separates
GSAP into a deferred chunk; no chunk-size warning is emitted. Browser smoke
checks cover mobile layout, theme persistence, navigation, project selection,
skill filtering, the supplied portrait, and responsive behavior. The latest
owner decisions are implemented: projects and credentials use editorial/text
presentations without optional media or external project links; the design URL
is a non-clickable placeholder; contact is a direct email link, not a form.

The complete portfolio was committed to `main` as `12feb53` and deployed
through GitHub Pages Actions. Repository Pages now uses the `workflow`
build type and reports `built`. The `Deploy to GitHub Pages` workflow run
`51956855116` succeeded. The public URL loads the portfolio, and live checks
returned HTTP 200 for both the resume PDF and portrait. No project
screenshots, project links, design gallery assets, certificate previews, or
hosted form are required. These are intentional content choices, not
outstanding asset requests. The actual design portfolio URL remains an
optional owner input to replace the visible placeholder.

The independent production audit passed the local lint, type-check, and
production build. Browser checks exercised all five case studies, the four
skill filters, theme persistence, mobile navigation, keyboard skip navigation,
reduced-motion behavior, image loading, and responsive widths from 320px to
1920px. Light-theme text contrast was corrected and measured above 4.5:1 for
the checked text and project labels. The public URL initially returned
GitHub's 404 page; after owner authorization, the Pages source was changed to
GitHub Actions and the successful workflow published the site. Screen-reader,
cross-browser, and real-device motion profiling are still pending. The
automated LinkedIn endpoint check returned HTTP 999, an inconclusive
anti-bot response rather than evidence that the profile is broken.

## Completed milestones

### 1. Foundation and asset intake

- React, TypeScript, Vite, Tailwind CSS 4, Framer Motion, GSAP/ScrollTrigger,
  and Lucide React are installed and configured.
- Vite is configured with `base: '/'`; the GitHub Actions Pages workflow is
  present.
- The full brief, implementation roadmap, and development checklist are
  recorded in the repository.
- The supplied resume and actual JPEG portrait are saved at
  `public/assets/Nimisha-Sonare-Resume.pdf` and `public/assets/profile.jpg`.
- The resume is available from the hero, navigation, and contact area.

### 2. Resume-backed content

- Verified education, seven experience roles, five projects, technical skills,
  achievements, certifications, and dates are in `src/data/portfolio.ts`.
- The brief/resume conflicts are documented in the resume reconciliation
  addendum in `PORTFOLIO_BRIEF.md`.
- Project illustrations are original abstract CSS compositions and are not
  presented as product screenshots. Individual project repository/demo links
  and certificate previews are intentionally omitted.

### 3. Art direction, shell, and motion

- A custom editorial/cosmic design system includes distinct dark and light
  theme tokens, a persistent theme switcher, responsive navigation, active
  section state, skip link, and scroll progress.
- A Canvas 2D star/orbit field is theme-aware, uses depth and pointer/scroll
  response, adds capped click-burst particles for fine pointers, limits
  rendering cost, pauses in hidden tabs, and becomes static for reduced-motion
  preferences.
- GSAP/ScrollTrigger powers directional section reveals, portrait parallax,
  timeline progress, and magnetic controls. It is loaded as a separate chunk.
  Framer Motion powers interface and content transitions.
- The custom cursor is limited to fine pointers and disabled for reduced motion.
  Touch devices retain native pointer behavior.
- Motion settings and CSS alternatives respect reduced-motion preferences.

### 4. Portfolio sections

All requested top-level sections are present: hero, continuous skills ticker,
about, education, experience, five technical projects, skills, achievements
and certifications, design portfolio, contact, and footer.

- The hero uses the supplied portrait, verified identity, resume download, work
  and contact calls to action, a non-blocking staggered descriptor reveal, and
  a scroll cue.
- Project descriptions and technology lists are resume-backed. The carousel
  has working controls and expandable details; its artwork is labelled as an
  abstract diagram, not a product screenshot.
- Skills categories are interactive and avoid unverified proficiency scores.
- Credentials use a typography-based list, with no preview or verification
  links. Achievements retain their resume-backed presentation.
- The design section remains present with a clearly labelled, non-clickable
  external portfolio URL placeholder. No gallery assets or invented design
  work are included.
- Contact uses the resume-verified email address in a direct `mailto:` link.
  There is no nonfunctional or hosted-form placeholder.
- The footer includes owner name, current-year copyright, social links,
  back-to-top, and a second skills ticker.

## Remaining owner inputs and follow-up QA

1. Optionally provide the actual design portfolio URL to replace the visible
   placeholder. This is not required to complete or audit the site.
2. Complete the broader screen-reader/cross-browser audit and real-device
   animation profiling; these were not covered by the deployment smoke test.

## Validation and limitations

- `npm run lint`, `npm run check`, and `npm run build` are the required local
  validation commands.
- Browser checks have verified no horizontal overflow from 320px to 1920px
  across breakpoint-adjacent sizes, persisted theme selection, mobile menu
  open/close, project navigation, category filtering, timeline progress,
  reduced motion, image dimensions, resume download URL, direct email link,
  non-clickable design URL placeholder, and absence of a contact form.
- A complete screen-reader/cross-browser audit and real-device animation
  profiling remain release checks.
- The direct contact link depends on the visitor having a configured email
  application; no hosted submission service is used or implied.
- Deployment is intentionally not performed without owner approval.
