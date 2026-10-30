# AGENTS.md — RTI Website

This is the **repository-level working agreement for Codex**. Keep it practical and lightweight. Read `ROADMAP.md` before implementing a sprint chunk.

## Goal and current scope

Build a high-quality, accessible, responsive, search-friendly homepage (`/`) for **Rakennustyö Immonen**, using the client-approved design and real business content.

The homepage is the reference implementation for subsequent work. **Only homepage sprint chunks in `ROADMAP.md` are in scope.** Do not implement or plan other pages unless the owner explicitly requests it.

**Craftsmanship principle:** Use AI to reduce repetitive implementation work, not to reduce care. Understand the user-facing problem; make deliberate UX decisions; deliver simple, maintainable, thoughtful work rather than generic output.

## Existing technical foundation

- SvelteKit + Svelte 5, TypeScript, Tailwind CSS v4, pnpm.
- ESLint and Prettier are configured. Preserve their existing conventions.
- The project was generated as a minimal starter. Existing files include `src/routes/+page.svelte`, `src/routes/+layout.svelte`, `src/routes/layout.css` and `vite.config.ts`.
- The starter currently uses `@sveltejs/adapter-auto` through `vite.config.ts`. When instructed by the foundation chunk, adopt appropriate static generation/prerendering, following the version of SvelteKit actually installed.
- No Vitest, Playwright, TopHat runtime, CMS, backend or additional UI framework is required.

Use `pnpm` exclusively. Standard validation commands:

```sh
pnpm check
pnpm lint
pnpm build
```

Do not assume those checks test visual behavior or accessibility.

## Design and content authority

1. **Read `docs/design/DESIGN.md`** for the recovered palette, typography, layout decisions and reference-file locations. Follow the **latest client-approved** mockups, genuine assets, content and explicit owner decisions. The approved screenshots, final logo and photography have not yet been imported; verify they are accessible before visual implementation.
2. If reference versions conflict, favor the most recent explicitly approved decision and flag meaningful uncertainty.
3. Do **not** invent a new visual identity, logo, photographs, testimonials, completed projects, business claims, contact information or final copy.
4. Approved direction: **Warm, Refined Craftsmanship**; use the named Tailwind CSS v4 brand tokens in `src/routes/layout.css` instead of inventing hex values. **Noto Serif** headings and **Noto Sans** body/UI supersede Libre Baskerville. The families are configured but their font files are **not yet loaded**; add approved, licensed font assets before claiming visual fidelity.
5. Use the full **Rakennustyö Immonen** name in the approved logo, **not** the rejected RTI acronym wordmark.
6. Homepage composition: header → hero → 3 services → 4 reference previews → About Mikko → footer. Hero uses the approved evening terrace/pergola image, headline “Rakennetaan parempaa arkiympäristöä.” and plum “SOITA MIKOLLE” action, subject to the final approved copy and real telephone link.
7. Use factual, modest Finnish copy and real work photography; do not substitute generic AI imagery or promotional filler.

## UX, accessibility and frontend quality

- Use semantic HTML and a logical heading hierarchy; prefer native elements over custom widgets.
- Follow WCAG 2.2 AA-relevant practices: keyboard operability, visible focus, labels, sufficient contrast, meaningful image text alternatives, sensible focus management, accessible targets, zoom/reflow support and reduced-motion handling.
- Build responsive, content-led layouts; do not create a separate hardcoded design for each screenshot.
- Manually target **390px mobile**, **768px tablet portrait**, **1440px desktop** and **1920px wide desktop**, with **320px overflow/usability fallback** and checks between target widths.
- Use the approved sticky-header behavior, active-page underline and accessible mobile menu. Account for menu close/focus/scroll states and touch interaction.
- Five navigation labels are planned: ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS. **Do not create the other routes now.** Do not present links to nonexistent routes as working; raise and document a suitable interim approach for human approval.
- Respect typography, line length, spacing, image crop, hover/focus/active states and readability. Subtle details matter when they serve the experience.
- Keep JavaScript and dependencies minimal. Prefer Svelte and CSS features already available in the project.
- Optimize images with suitable dimensions/formats and appropriate loading priority. Avoid unnecessary layout shift and motion.

## SEO and content integrity

- Use Finnish page language and meaningful, unique homepage title/description, semantic content and crawlable text.
- Set canonical URL, Open Graph image and business metadata **only when their actual values are confirmed**; never fabricate them.
- Make phone/contact actions functional only with verified destinations; otherwise flag a required input rather than guessing.
- Respect the fact that this phase is **not** the launch of the complete multipage site.

## Implementation boundaries

- Implement only the **assigned sprint chunk** and its acceptance criteria from `ROADMAP.md`. Do not opportunistically build future chunks.
- Choose the simplest maintainable implementation; extract components when they meaningfully improve reuse or clarity, not in anticipation of hypothetical features.
- Do not add dependencies, new frameworks, automated test suites, CI machinery or additional agent/skill infrastructure without explicit owner approval.
- Do not use mandatory TDD. Automated browser testing is not required for this project; human code review and manual QA remain essential.
- Do not overwrite approved assets or reinterpret the mockups to fit generic templates.
- When missing requirements or assets block faithful implementation, explain the exact gap and request an owner decision rather than silently making up an answer.

## Git, verification and handover

1. Work on a focused feature branch; create a pull request targeting `main` (the current default branch). Never commit directly to `main`.
2. Before opening a PR, run `pnpm check`, `pnpm lint` and `pnpm build` for code changes. If a command cannot be run or fails, report that accurately; do not claim success.
3. Describe the implemented chunk, files/behavior changed, commands run, responsive/manual checks actually completed, notable decisions and remaining issues.
4. Request **human code review and manual QA**. The owner decides acceptance and merge. Do not merge or expand scope without explicit approval.
5. Do not mark a chunk complete simply because code compiles. Visual fidelity, content accuracy, accessibility and real interaction behavior must be reviewed.

## Code review priorities

Flag unintended scope expansion, deviations from the approved design, missing or misleading content, inaccessible interactions, broken navigation, regressions at the reference widths, excessive dependencies, and unsupported claims that QA was completed. Favor specific actionable findings over process ceremony.
