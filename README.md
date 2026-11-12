# Rakennustyö Immonen — Website

SvelteKit 5 / TypeScript / Tailwind CSS v4 website for Rakennustyö Immonen. The visual language is **Warm, Refined Craftsmanship**: warm cream/sand surfaces, dark olive header, subtle plum accents, and self-hosted Noto Serif / Noto Sans.

## Local development

```sh
pnpm install
pnpm dev
```

Validation for code changes:

```sh
pnpm check
pnpm lint
pnpm build
```

## Site and content structure

- `src/routes/` — dedicated pages including homepage, `/palvelut` and `/referenssit`.
- `src/lib/components/` — page-specific and shared Svelte components.
- `src/lib/utils/services.ts` — **planned** extraction of the existing Services data from `ServiceSections.svelte`; must preserve the currently published layout/content exactly.
- `src/lib/utils/references.ts` — **planned** typed records for real completed projects, copy, optional highlights/location, and ordered image pairs.
- `static/images/hero/` — dedicated page hero imagery.
- `static/images/references/<project-slug>/thumbnails/` — **planned** small gallery images.
- `static/images/references/<project-slug>/full-size/` — **planned** matching larger lightbox images.

The two image variants should use matching filenames per project (for example `01.webp`); each reference data record explicitly names its thumbnail and full-size paths and alt text. No automated image discovery, database or CMS is needed.

The References design follows the Palvelut page's palette, responsive hero and alternating section backgrounds. Unlike Palvelut, each reference always has a **small thumbnail gallery on the left** and text on the right at desktop widths, with accessible project-scoped lightbox navigation.

**Implementation status:** The References route currently contains placeholder content. The data extraction, galleries and image folders above are approved **plans**, not completed features. Genuine owner/client photographs and factual descriptions are required before publishing references.

## Project documentation

- [Roadmap](ROADMAP.md) — planned tasks, review/QA and up-to-date 12 Nov References decisions
- [Design reference](docs/design/DESIGN.md) — brand tokens, typography and page layout contract
- [Agent working agreement](AGENTS.md) — coding and human approval rules

Changes use focused feature branches and pull requests to `main`, with owner review and approval before merge. Do not treat a passing build or a mockup as publication approval.
