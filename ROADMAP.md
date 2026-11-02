# RTI Website — Homepage Roadmap

**Status:** Proposed for review  
**Current scope:** Homepage (`/`) only  
**Development method:** Codex implementation → pull request → human code review and manual QA → approval and merge

## Purpose

Build the Rakennustyö Immonen homepage as the reference implementation for the website's visual language, responsive behavior, accessibility, SEO foundations and code quality. Get this one page right before planning or implementing the remaining pages.

**Hopping Wolf principle:** AI removes repetitive technical burden so we can concentrate on the real problem, user experience and thoughtful craftsmanship. Working code is the starting point, not the definition of a finished product.

This roadmap deliberately does **not** plan the other pages. No TopHat orchestration, mandatory TDD, Vitest or Playwright is required.

## Design authority and prerequisites

Use the latest **client-approved** RTI designs, content and original assets as the implementation authority. Before beginning visual implementation, add or otherwise make these materials available to the coding agent in the working project, and confirm which versions are final. They are **not part of the freshly initialized repository yet**.

Known approved direction and homepage requirements:

- **Visual direction:** Warm, Refined Craftsmanship; earthy palette, restrained plum accents, dark header (previously approved as `#232213`).
- **Typography:** Noto Serif for headings and Noto Sans for body/UI (the later approved choice supersedes earlier Libre Baskerville references).
- **Logo:** Rakennustyö Immonen spelled out; do not reintroduce the rejected RTI acronym as a wordmark. Confirm the approved full-name logo asset.
- **Home section order:** Header → Hero → Services (4 cards) → References (4 previews) → About Mikko → Footer.
- **Hero direction:** Approved evening terrace/pergola photograph, left-side readability gradient, heading “Rakennetaan parempaa arkiympäristöä.” and plum CTA “SOITA MIKOLLE”. Use approved final copy/asset when available.
- **Global navigation labels:** ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS. These are the eventual multipage navigation structure, **not** authorization to build those pages now.
- **Voice and content:** Grounded, factual Finnish copy and genuine work photography; avoid unsupported claims, generic AI-written sales slogans and invented client references.

If approved materials are unavailable or contradict one another, flag the gap for a human decision instead of generating a new design. Do not invent final logo, photographs, copy, business contact information or destination URLs.

## Responsive reference targets

| Viewport width | Intent                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------- |
| **390px**      | Primary mobile design; compact header and accessible mobile menu                                                |
| **768px**      | Tablet portrait layout                                                                                          |
| **1440px**     | Primary desktop reference (initial viewport height 900px; page scrolls)                                         |
| **1920px**     | Wide desktop with intentionally centered content (approx. 1360px maximum container, subject to approved design) |

These are **manual QA checkpoints, not fixed CSS breakpoints**. Design fluidly between sizes, check 320px as a minimum usability/overflow fallback, and inspect intermediate widths where layout or navigation changes.

## Sprint chunks

### 1. Foundation and approved design inputs

Tasks:

- Confirm the final mockups, design decisions, Finnish content and actual RTI assets are accessible to Codex.
- Establish reusable, minimal design tokens for colors, fonts, spacing and layout based on the approved references.
- Confirm the homepage's semantic structure and the plan for shared header/footer without overengineering component abstractions.
- Replace the starter's `adapter-auto` setup with an appropriate static prerender configuration when implementation begins; the fresh project currently configures its adapter in `vite.config.ts`.
- Agree how the five navigation labels are represented **before** the other four routes exist; do not ship dead or misleading links.

**Acceptance:** Design/source gaps are identified; foundation choices are consistent with approved references; the project remains minimal, and `pnpm check`, `pnpm lint`, `pnpm build` pass after configuration changes.

### 2. Header, navigation and hero

Tasks:

- Build the approved full-name branding and five-label navigation presentation, current-page underline and keyboard-visible focus states.
- Implement the sticky desktop header with its intended larger-to-compact scroll behavior.
- Implement the 390px mobile header (reference height approximately 64px) and accessible menu overlay; handle focus, close behavior and page scrolling carefully.
- Build the hero with approved photograph, responsive crop, readable gradient, headline, intro and telephone CTA once the actual number is confirmed.

**Acceptance:** Appearance is faithful at 390/768/1440/1920; navigation/menu is keyboard- and touch-usable; no invented or broken link targets; hero copy remains readable over the photograph and with text zoom.

### 3. Homepage content and footer

Tasks:

- Implement four responsive service cards with meaningful headings and approved copy. Use the editorial introduction-left / four-cards-right composition on wide desktop, introduction left / 2 × 2 cards right on smaller desktop, a 2 × 2 grid on tablet, and a single column on mobile, following the Issue #23 refinement in `docs/design/DESIGN.md`. Confirm all four real service categories and their descriptions with the client; do not invent a fourth offering.
- Implement four references previews with supplied real project imagery and appropriate image descriptions.
- Implement the About Mikko section using approved content and imagery.
- Complete the footer with factual business/contact details and valid actions when supplied.
- Reuse simple components only where repetition warrants them.

**Acceptance:** Correct section order and hierarchy; content is genuine and accurate; responsive images do not distort or unexpectedly crop important subjects; no filler copy, placeholder references or dead interactions are presented as finished.

### 4. Responsive refinement and craftsmanship

Tasks:

- Compare implementation side by side with approved designs at the four reference widths and inspect intermediate widths/320px fallback.
- Refine spacing rhythm, line wrapping, typography, image crops, card behavior, visual hierarchy and header transitions.
- Review hover, focus, active and menu states, touch targets and reduced-motion behavior.
- Check that responsive decisions serve actual usability rather than merely matching screenshots.

**Acceptance:** No unintended horizontal scrolling, clipped controls or visual regressions; differences from mockups are intentional and documented for human review.

### 5. Homepage acceptance: accessibility, SEO, performance and manual QA

Tasks:

- Review WCAG 2.2 AA-relevant basics: semantic landmarks/headings, labels, keyboard support, visible focus, contrast, image alternatives, zoom/reflow and motion preferences.
- Verify Finnish language metadata, useful title/description, crawlable text, sensible heading hierarchy and real social-sharing metadata only when assets/URLs are known.
- Review image formats, dimensions, lazy loading (except critical hero treatment), font loading, layout stability and unnecessary client-side JavaScript.
- Run `pnpm check`, `pnpm lint` and `pnpm build`; inspect the rendered homepage manually at 390/768/1440/1920, 320px and meaningful intermediate widths.
- Record findings in the PR, resolve blocking issues and obtain human review/QA approval.

**Acceptance:** Automated checks pass; accessibility, responsive and content checks have documented human results; no unresolved blocking issues; owner approves the homepage as the reference implementation.

## Completion and PR contract

- Complete **one focused sprint chunk at a time**, normally in one feature branch and PR.
- The PR description states the scope, relevant decisions, commands run, manual checks actually performed and outstanding issues. **Never claim manual/browser checks were performed if they were not.**
- Human reviews code and rendered UI, requests changes when needed and explicitly approves before merge.
- A passing build is **not** proof of visual fidelity, usability or accessibility.
- This phase approves a **homepage reference**, not a fully released multipage website. Navigation to future pages must not be presented as working until those pages exist.
- Do not expand this roadmap to additional pages until the homepage is approved and the owner requests the next planning step.
