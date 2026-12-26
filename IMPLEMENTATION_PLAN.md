# Implementation plan

This plan turns the complete design brief and its later owner-decision
addenda in `PORTFOLIO_BRIEF.md` into a finished front-end implementation.
The resume is the source of truth for professional facts.

## Delivery status

The latest visual refinements are deployed to GitHub Pages from commit
`da0394b`. The official Pages Actions run
`51960838020` succeeded, and the public site, resume PDF, and portrait returned
HTTP 200 in browser checks. The deployed page confirms the “Developer” chip,
the owner-confirmed design link, and the absence of visible project-art
disclaimers. These refinements implement the latest owner decisions: a
neon-dark-navy viewport frame, richer cosmic styling, more refined timeline
motion, a confirmed design-portfolio destination, clearer hero spacing and
chip copy, no visible project-art disclaimers, and a polished contact section.
Lint, TypeScript checking, production build, and focused desktop/mobile browser
checks pass. The existing cross-browser, screen-reader, and real-device motion
profiling follow-up remains outstanding.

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
  section state, skip link, scroll progress, and a restrained animated neon
  frame around the dark-navy viewport.
- A Canvas 2D star/orbit field is theme-aware, uses depth and pointer/scroll
  response, adds capped click-burst particles for fine pointers, limits
  rendering cost, pauses in hidden tabs, and becomes static for reduced-motion
  preferences. Layered navy/indigo ambient gradients deepen the cosmic field.
- GSAP/ScrollTrigger powers directional section reveals, portrait parallax,
  timeline progress, and magnetic controls. Timeline nodes add a restrained
  pulse and cards lift on hover. GSAP is loaded as a separate chunk.
  Framer Motion powers interface and content transitions.
- The custom cursor is limited to fine pointers and disabled for reduced motion.
  Touch devices retain native pointer behavior.
- Motion settings and CSS alternatives respect reduced-motion preferences.

### 4. Portfolio sections

All requested top-level sections are present: hero, continuous skills ticker,
about, education, experience, five technical projects, skills, achievements
and certifications, design portfolio, contact, and footer.

- The hero uses the supplied portrait, verified identity, resume download, work
  and contact calls to action, a non-blocking staggered descriptor reveal,
  spaced typewriter focus copy, and a scroll cue. The portrait chips read
  “Applied AI/ML,” “Developer,” and “UI/UX Design.”
- Project descriptions and technology lists are resume-backed. The carousel
  has working controls and expandable details with original abstract artwork;
  no fabricated screenshot claims or visible omission disclaimers are shown.
- Skills categories are interactive and avoid unverified proficiency scores.
- Credentials use a typography-based list, with no preview or verification
  links. Achievements retain their resume-backed presentation.
- The design section links to the owner-confirmed
  `https://nimishas-design-portfolio.vercel.app/`. No gallery assets or
  invented design work are included.
- Contact uses the resume-verified email address in a direct `mailto:` link.
  GitHub and LinkedIn use recognizable Font Awesome brand marks, and email
  uses a Lucide icon; both contact headings and the direct-contact panel have
  a more compact, refined treatment. There is no nonfunctional or hosted-form
  placeholder.
- The footer includes owner name, current-year copyright, social links,
  back-to-top, and a second skills ticker.

## Remaining follow-up QA

1. Complete the broader screen-reader/cross-browser audit and real-device
   animation profiling; these were not covered by the deployment smoke test.

## Validation and limitations

- `npm run lint`, `npm run check`, and `npm run build` are the required local
  validation commands.
- Browser checks have verified no horizontal overflow from 320px to 1920px
  across breakpoint-adjacent sizes, persisted theme selection, mobile menu
  open/close, project navigation, category filtering, timeline progress,
  reduced motion, image dimensions, resume download URL, direct email link,
  confirmed external design URL, and absence of a contact form.
- A complete screen-reader/cross-browser audit and real-device animation
  profiling remain release checks.
- The direct contact link depends on the visitor having a configured email
  application; no hosted submission service is used or implied.
