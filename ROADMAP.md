# RTI Website — Development Roadmap

**Status:** Homepage baseline implemented; Phase 2 multipage work planned (not publication approval)  
**Current scope:** Homepage (`/`) plus approved Phase 2 plans for `/palvelut` and `/referenssit`  
**Development method:** Codex implementation → pull request → human code review and manual QA → approval and merge

## Purpose

Build the Rakennustyö Immonen homepage as the reference implementation for the website's visual language, responsive behavior, accessibility, SEO foundations and code quality. Use the homepage as the established reference while extending the site with independently reviewable pages.

**Hopping Wolf principle:** AI removes repetitive technical burden so we can concentrate on the real problem, user experience and thoughtful craftsmanship. Working code is the starting point, not the definition of a finished product.

The original homepage sprint plan is retained below as a historical baseline. Phase 2 is defined after it. No TopHat orchestration, mandatory TDD, Vitest or Playwright is required.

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

## Phase 1 — Homepage sprint chunks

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
- Phase 2 was explicitly requested by the owner after the homepage visual baseline was accepted for continued development (without declaring all homepage content or QA complete).

## Phase 2 — Palvelut and Referenssit (owner-approved direction, 2026-11-03)

### Goal and design contract

Implement two **dedicated routes** using one-page, vertically scrolling layouts: `/palvelut` and `/referenssit`. Preserve the existing shared header/footer, Warm Refined Craftsmanship styling, Noto typography, centered content widths, and responsive behavior. Each page item is a **separate full-width section**, with alternating existing warm background tokens like the homepage. No individual service or project-detail routes are needed in this phase. Do not fabricate client-approved content, project facts, contact data, or photography.

The homepage is a working visual baseline, **not final publication approval**. Outstanding content approvals in Issue #4 and release/QA checks in Issue #6 remain open. Phase 2 work must not accidentally publish the unfinished site; review existing `noindex` behavior at integration time.

### Phase 2A — Shared route and section foundations

- Implement the two explicit SvelteKit page routes and correct active-navigation state; remove dead-link behavior **only for routes that really exist**. Keep Mikko/Yhteys destinations guarded until built.
- Reuse established layout primitives/tokens; avoid a new page builder or generic component architecture. Plan visible heading hierarchy, alternating section surfaces, sensible scroll landmarks and responsive image placement.
- Confirm the route integration works with static prerendering and browser back/forward navigation.

### Phase 2B — Palvelut: four consecutive service sections

- Add a compact page introduction followed by exactly four service sections, in this order: **Remontit**, **Rakentaminen**, **Korjaukset**, **Terassit & pihatyöt**.
- Alternate existing warm background colors between successive sections. Provide adequate visual separation, editorial headings, useful client-approved text and appropriate genuine photos **only if available**; clearly mark approval gaps in development documentation, not as invented final claims.
- A simple image-and-copy composition may alternate image side on desktop and stack gracefully on mobile. Avoid unnecessary service jump-navigation or separate service pages.
- End with one clear, verified contact CTA when contact data and destination are known; do not create fake clickable actions.

### Phase 2C — Referenssit: browsable single-page project collection

- Add a page introduction, then one section **per real project** with alternating warm backgrounds, meaningful project heading, factual description (when approved), and real project photography. Start with the four existing reference projects; do not invent projects or details.
- Use a compact **on-page project index** (names linked to anchored project sections) to make a longer list practical. Native anchors must work without JavaScript, with stable unique IDs and appropriate scroll offset below the sticky header. Provide an unobtrusive “Takaisin kohdeluetteloon” return link where useful. An index is navigation, not filtering; do not implement category filters until warranted by actual project volume/metadata.
- Each project section can contain a restrained accessible multi-photo gallery **only where real assets exist**. Preserve image ordering, alt text, sizes, aspect ratios, loading efficiency and responsive behavior. Choose the simplest usable gallery interaction (or an accessible non-interactive image grid) based on the actual media and user QA; do not build a carousel engine or lightbox without a validated need.
- Scale gracefully beyond four projects through an explicit, maintainable project-data structure; avoid unnecessary CMS or database work.

### Phase 2D — Integrated QA and release readiness

- Test widths 320, 390, 768, 1024, 1440, 1920px and meaningful intermediate sizes; no overflow, clipped sticky-header targets or misleading affordances.
- Verify semantic headings/landmarks, keyboard navigation, visible focus, alt text, reduced motion, appropriate contrast, scroll anchors and browser history.
- Verify real navigation from header/homepage previews to the implemented destinations; only convert placeholder `LUE LISÄÄ` actions into functional links when the destinations are appropriate. Preserve existing accessible behavior otherwise.
- Run `pnpm check`, `pnpm lint`, `pnpm build`, `git diff --check`; document browser QA accurately, complete human review and approval before merging. Publication readiness is a later explicit decision after outstanding content/QA blockers are resolved.

### Delivery order and issue isolation

1. Shared route/navigation and section foundations.
2. Palvelut one-page service sections.
3. Referenssit one-page project sections and project data.
4. Referenssit on-page project index/anchor navigation.
5. Referenssit project image presentation/gallery, scoped to verified assets and a simple accessible solution.
6. Cross-page integration and manual QA.

Each task should have a narrow branch/PR targeting `main`, with explicit owner approval before merging. Dependent tasks may wait for their predecessor; keep documentation and asset approval gaps visible. Avoid treating the roadmap itself as approval to implement all tasks in a single PR.

## Phase 2E — Current owner-approved References implementation plan (2026-11-12)

**This section supersedes conflicting earlier Phase 2B/2C gallery, ordering, and project-index suggestions.** The present Palvelut page is already implemented; its actual layout/content and the owner's latest decisions are authoritative, not the historical service ordering above.

### Task 1 — Behavior-preserving Services data extraction

- Move the existing `services` array from `src/lib/components/services/ServiceSections.svelte` into `src/lib/utils/services.ts` and import it into the component.
- Preserve the **current** service names/order, IDs, copy, alt text, image bases, image-side behavior, styling, section colors, responsive layout and navigation without alterations. Do not reintroduce the obsolete Phase 2B service order.
- Keep types close to their data; no new generic content infrastructure, CMS or backend.
- Verify no visual or functional differences before proceeding to the References work. This is its own focused PR/approval.

### Task 2 — References data model and image convention

- Store typed reference records in `src/lib/utils/references.ts`. Each real project has a stable `id`/slug, title, factual description, optional location/highlights, and an ordered array of images.
- Each image explicitly provides a `thumbnail` path, a `full` path (the **data property** name, not the folder name), and meaningful `alt` text. Do not infer image content from filenames or automatically scan folders.
- One project directory per reference at **`static/images/references/gallery/<project-slug>/`**, containing **`thumbnail/` and `full-size/`**. The `gallery/` level separates full project galleries from existing homepage reference images and other legacy assets directly under `static/images/references/`. Matching filenames (e.g. `01.webp` in both folders) identify the paired assets.
- Baseline assets: thumbnails around 400 × 300 (4:3); lightbox images up to approximately 1920px wide, never upscaled. Prefer optimized WebP and confirm real file availability. Dimensions/quality are guidance, not requirements to distort originals.
- Add only genuine Mikko-provided project photographs and confirmed claims; do not fill incomplete references with fabricated project facts or stock/AI imagery. No hard-coded requirement for four projects.

### Task 3 — Referenssit route and visual implementation

- Use the current Palvelut page and the owner's **2026-11-12 wide desktop References mockup** as visual direction, with the _real_ palette/fonts/brand/navigation from the live Palvelut page taking priority over any incidental image-generation inaccuracies. Mockup is a review artifact, not runtime imagery.
- Same dark header, warm cream/sand **alternating section backgrounds**, centered content width, font pair, section rhythm and restrained plum accents as Palvelut.
- Dedicated References hero with the Palvelut hero's responsive behavior, left readability gradient, desktop 1600 × 550 and mobile 600 × 450 photo variants. Use `static/images/hero/references-hero-desktop.*` and `references-hero-mobile.*` only when approved real imagery exists. Keep the hero separate from project data.
- Each reference gets one full-width section. **Never alternate the columns:** on desktop a compact **thumbnail grid on the LEFT**, project information on the RIGHT, starting near a 1/3 gallery : 2/3 copy layout as the current visual baseline (adjust after human browser QA). This left/right arrangement **supersedes** the earlier right-hand gallery and 1/3 copy : 2/3 gallery proposals.
- Thumbnails remain visibly small in a responsive grid (initially 2 columns) with consistent approximately 4:3 crops, subtle corner radius and existing shadow treatment; a project may have any reasonable number of images.
- On narrow viewports, stack project heading/description and gallery into an accessible reading order; choose exact breakpoint/order by real-device/browser QA, not blindly from the mockup.
- Thumbnails open an **accessible lightbox** displaying the paired `full-size/` asset uncropped, with previous/next restricted to the selected project's photographs, Escape/close behavior, keyboard controls, focus management/return, useful labels and no unnecessary third-party dependency.
- No individual reference detail pages, filter system, project CMS or mandatory on-page index/“Takaisin kohdeluetteloon” navigation. Reconsider only with explicit owner request if the project count warrants it.
- End with a restrained contact CTA using only verified destinations/copy.

### Reference gallery asset import (owner update, 2026-11-13)

- The owner prepared 11 project galleries using the separate WookleDoo batch utility. Assets are delivered in PR #52: 118 WebP files forming 59 matching `thumbnail/` + `full-size/` pairs. Confirm PR #52 is merged into `main` before implementation. The singular `thumbnail/` is the actual exporter output and the approved convention for this project.
- Do not automatically relocate or rename the pre-existing homepage reference images or sibling folders. Their paths may already be used by the homepage. Consider a separate, behavior-preserving homepage asset cleanup **after** the gallery works, with all imports/paths updated together.
- Inspect the exact real filenames and nested `thumbnail/`/`full-size/` pairs before populating `references.ts`. Project titles/descriptions/locations still require factual confirmation; filenames are not authority for claims.

### QA, dependencies and approval

1. Services data-only refactor with independent verification and owner review.
2. References records, asset pairs, route hero/sections and lightbox. Split into focused PRs if useful; do not fabricate missing client imagery or implement unapproved placeholders as factual work.
3. Verify `pnpm check`, `pnpm lint`, `pnpm build`, `git diff --check` for code changes; manual QA at 320/390/768/1024/1440/1920px plus intermediate widths, lightbox keyboard/focus/touch, image loading, and preservation of Palvelut.
4. Owner reviews and explicitly approves each PR before merge. Keep existing `noindex`/launch restrictions until publication is separately approved.
