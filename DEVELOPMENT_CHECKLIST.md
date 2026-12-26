# Development checklist

Status reflects the implementation in the repository. A checked item is
implemented; a pending item requires release-level validation or owner
approval. The resume remains the source of truth. Project/certificate media
and external project links are intentionally not required.

## Brief, facts, and assets

- [x] Capture the complete design/development brief in `PORTFOLIO_BRIEF.md`.
- [x] Record the roadmap, dependencies, and technical resolutions in
  `IMPLEMENTATION_PLAN.md`.
- [x] Review the supplied resume and reconcile factual conflicts.
- [x] Save the actual resume to `public/assets/Nimisha-Sonare-Resume.pdf`.
- [x] Save the supplied, unaltered JPEG portrait to `public/assets/profile.jpg`.
- [x] Use the supplied image in the hero and profile content; reserve dimensions
  to prevent layout shift.
- [x] Use the resume for education, roles, dates, projects, skills,
  achievements, and certifications.
- [x] Use the owner-confirmed design portfolio URL:
  `https://nimishas-design-portfolio.vercel.app/`.
- [x] Treat additional project, design-gallery, and certificate assets as
  intentionally unnecessary.
- [x] Omit project repository/demo links, certificate previews, and hosted
  contact-form submission by owner decision.

## Visual direction and themes

- [x] Build a premium, editorial visual system with a restrained cosmic
  atmosphere rather than a generic portfolio template.
- [x] Establish distinct dark and light color tokens, surfaces, typography,
  dividers, and interaction states.
- [x] Default to dark theme and persist the visitor's theme preference.
- [x] Provide an accessible sun/moon theme button and update browser theme
  color with the selection.
- [x] Apply the theme across page surfaces, navigation, content, and Canvas
  background.
- [x] Use responsive layouts and prevent horizontal overflow from 320px to
  1920px, including widths adjacent to responsive breakpoints.
- [x] Keep the visual system readable without excessive neon, glass effects,
  or generated/stock imagery.
- [x] Add a restrained neon-dark-navy viewport frame and deepen the cosmic
  color while preserving readable content and responsive layout.
- [x] Verify light-theme small-text contrast: muted copy is at least 4.64:1,
  primary-button text is 6.65:1, and project accent labels are at least 6.02:1.

## Cosmic background, cursor, and motion

- [x] Implement the cosmic environment using Canvas 2D; Three.js is not
  included because it is unnecessary for this design.
- [x] Render depth-varied stars, restrained orbital geometry, and subtle
  pointer/scroll response.
- [x] Theme the Canvas colors and hide it from assistive technology.
- [x] Cap pixel ratio and particle count, reduce mobile frame rate, pause while
  the page is hidden, and clean up listeners.
- [x] Make the Canvas static when reduced motion is requested.
- [x] Limit the custom cursor to fine pointers and disable it for reduced
  motion; retain the native cursor on touch devices.
- [x] Add a smoothed cursor trail and contextual state over interactive targets.
- [x] Add a restrained pointer-triggered particle burst in the Canvas for fine
  pointers; cap particles and disable bursts for reduced motion.
- [x] Use restrained magnetic button movement, GSAP/ScrollTrigger reveals and
  portrait parallax, and Framer Motion interface transitions.
- [x] Defer GSAP to a separate production chunk and respect reduced-motion
  preferences in GSAP, Framer Motion, and CSS.
- [x] Animate the hero introduction without a blocking loading screen.
- [x] Omit image distortion to preserve the supplied photograph and avoid
  unnecessary motion and rendering cost.

## Navigation and hero

- [x] Display the Nimisha Sonare wordmark and Home, About, Experience,
  Projects, Skills, Achievements, and Contact navigation.
- [x] Include theme control and resume download in the header.
- [x] Track the active section and show scroll progress.
- [x] Add a responsive mobile menu with touch controls, Escape handling, and
  accessible state/labels.
- [x] Add a skip-to-content link and visible keyboard focus styles.
- [x] Introduce the verified “PORTFOLIO / NIMISHA SONARE” identity and
  undergraduate status.
- [x] Use the supplied portrait, set intrinsic dimensions, and prioritize its
  hero load.
- [x] Provide working View My Work, Download Resume, Let's Connect, and scroll
  actions.
- [x] Use verified location and expected graduation information; do not claim
  a completed degree.
- [x] Reveal the verified undergraduate descriptor with a staggered word
  entrance and screen-reader-friendly text.
- [x] Add the accessible, reduced-motion-aware focus typewriter and floating
  technology chips without hiding the full professional description.
- [x] Leave a clear visual gap after “Exploring,” use “Developer” on the
  portrait chip, and remove the extra portrait tagline.

## Skills ticker and about

- [x] Add a continuous, duplicated ticker using resume-confirmed skills.
- [x] Include a second ticker in the footer and disable ticker movement for
  reduced-motion preferences.
- [x] Add the editorial About section and resume-backed biography.
- [x] Include the profile image, academic details, verified Top 10 highlight,
  requested “5+ / Technical projects” copy, and “Listed Below / Leadership
  and professional roles” copy.

## Education and experience

- [x] Display the Bennett University, Greater Noida, Bachelor of Technology in
  Computer Science and Engineering, expected 2029.
- [x] Present the verified degree as an accessible one-entry timeline with a
  visible connector; do not infer an unprovided enrollment date.
- [x] Present all seven resume-verified experience roles, organizations, dates,
  and the supported Google Student Ambassador distinction.
- [x] Include each resume-provided role description without inventing one for
  positions that have no supporting description.
- [x] Use a semantic timeline/list and alternating reveal directions.
- [x] Animate experience timeline progress on scroll and alternate experience
  entries across the timeline.

## Projects and skills

- [x] Present the five resume-verified projects: SkillLens AI, ExceptionOS,
  EventMate AI, Privacy-Aware Perception Agent, and AdiShakti.
- [x] Preserve the technical descriptions and stack details from the resume.
- [x] Provide project carousel controls, accessible labels, transitions, and
  expandable technical descriptions.
- [x] Keep project artwork original and abstract; remove visible disclaimer
  captions without presenting fabricated screenshots as real products.
- [x] Omit individual repository/demo links and buttons by owner decision.
- [x] Use only original CSS-based project compositions.
- [x] Organize resume-confirmed technical skills into interactive categories.
- [x] Avoid arbitrary proficiency percentages.

## Achievements, certifications, and design portfolio

- [x] Present the resume-verified Google Student Ambassador achievement and
  Published Author entry.
- [x] Present the four resume-verified certifications with names, providers,
  and dates.
- [x] Present certifications in an elegant typography-based list with no
  preview buttons or verification links.
- [x] Link the design-focused section to the owner-confirmed portfolio URL.
- [x] Avoid fabricated design projects, gallery items, or images; additional
  design assets are not required.

## Social links, contact, and footer

- [x] Link verified GitHub, LinkedIn, professional email, and resume
  destinations; use recognizable icons for GitHub, LinkedIn, and email.
- [x] Provide a direct `mailto:` email action using the resume-verified address.
- [x] Refine the contact panel and contact typography; reduce both the section
  heading and oversized “LET'S CONNECT.” heading.
- [x] Remove the contact form; do not imply hosted or nonfunctional submission.
- [x] Add the owner name, current-year copyright, social links, back-to-top
  action, and skills ticker to the footer.

## Technical quality and release

- [x] Use modular React/TypeScript components and typed portfolio content.
- [x] Configure Vite for the root GitHub Pages domain and retain the Pages
  Actions workflow.
- [x] Configure Tailwind CSS 4; use semantic custom CSS for the bespoke visual
  system.
- [x] Add page title, description, canonical URL, and social metadata.
- [x] Add responsive image loading, intrinsic image dimensions, lightweight
  Canvas rendering, and reduced-motion behavior.
- [x] Run `npm run lint` successfully.
- [x] Run `npm run check` successfully.
- [x] Run `npm run build` successfully with GSAP code-split and no chunk-size
  warning.
- [x] Smoke-test theme persistence, mobile menu, project selection, skill
  filtering, timeline progress, resume path, direct email link, reduced
  motion, hero copy, and page overflow across responsive breakpoints.
- [ ] Complete the broader screen-reader and keyboard audit, cross-browser
  testing, and real-device animation/frame-time profiling.
- [x] Receive owner authorization, publish to `main`, and verify the final
  production deployment.

## Independent production audit — 2026-12-26

- [x] Inspect the built site in a browser: all nine requested content sections
  render, both portrait instances load at 1095px intrinsic width, all internal
  hash links resolve, and there are no unnamed buttons or runtime console
  errors during the browser smoke test.
- [x] Navigate each of the five project case studies and expand its technical
  story; confirm each has its own labelled abstract diagram and no project
  repository/demo links.
- [x] Exercise all four skill categories, project previous/next controls,
  mobile menu open/Escape/link-close behavior, and the keyboard skip link.
- [x] Verify theme preference persistence after reload and check light-theme
  contrast for muted text, primary button text, and all five project labels.
- [x] Verify reduced-motion behavior: Canvas stays static, ticker and hero
  typewriter stop, and both custom-cursor elements are hidden, including when
  the preference changes while the page is open.
- [x] Check responsive overflow at 320, 375, 620/621, 700/701, 850/851,
  1180/1181, 1440, and 1920 CSS pixels; none was detected.
- [x] Confirm the resume PDF and portrait endpoints return HTTP 200 locally;
  verify the resume-backed `mailto:`, confirmed design URL, and absence of a
  form or project external links.
- [x] Re-run `npm run lint`, `npm run check`, and `npm run build`; all pass.
- [x] Configure repository Pages to use the `workflow` build type and deploy
  through the official GitHub Pages Actions flow; run
  [51956855116](https://github.com/nimi-codes-26/nimi-codes-26.github.io/actions/runs/51956855116)
  succeeded on `main` at commit `12feb53`.
- [x] Verify `https://nimi-codes-26.github.io/` renders the portfolio and
  live resume/portrait endpoints return HTTP 200.
- [ ] LinkedIn could not be independently confirmed by automated HTTP check:
  the endpoint returned 999 (anti-bot response), which is inconclusive.

## Visual refinement QA — 2026-12-26

- [x] Verify the 1440px and 390px layouts, including the viewport frame and
  contact panel; neither size introduces horizontal overflow.
- [x] Confirm visible spacing after “Exploring,” separate hero descriptor
  words, the “Developer” portrait chip, and removal of the old portrait
  tagline.
- [x] Confirm the owner-provided design URL is linked and no project-art
  disclaimer or omitted-link copy appears in rendered page text.
- [x] Verify contact heading scale, direct email link, GitHub/LinkedIn brand
  icons, and their resume-backed destinations.
- [x] Confirm the cosmic canvas changes between frames, dark-theme frame
  animates, reduced motion disables that animation, and theme choice persists.
- [x] Exercise project navigation and details; browser reports no page errors,
  console errors, or failed requests.
- [x] Re-run lint, TypeScript check, production build, and diff whitespace
  checks successfully.
- [x] Publish commit `da0394b` through
  [GitHub Pages Actions run 51960838020](https://github.com/nimi-codes-26/nimi-codes-26.github.io/actions/runs/51960838020);
  verify the public site, resume PDF, and portrait return HTTP 200.

## Resume reconciliation notes

- Use undergraduate status, not “Computer Science Engineer” or a completed
  degree claim.
- The resume lists Python and C++ as general programming skills; JavaScript
  and TypeScript appear only as project technologies.
- Use January 2026 for the Deloitte Technology Job Simulation, not the
  conflicting June date in the brief.
- Include only the resume-supported Hacknfinity role and the verified
  achievement wording.
