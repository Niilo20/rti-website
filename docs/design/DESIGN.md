# RTI Homepage — Design Reference

This is the **small, practical design reference** for the Rakennustyö Immonen homepage. It replaces the need for the old TopHat documentation package. Read it together with [ROADMAP.md](../../ROADMAP.md), [AGENTS.md](../../AGENTS.md), and the approved screenshots when they are available in the repository.

## Authority and versioning

- **Latest approved client mockups and direct decisions** have priority over historical drafts.
- The palette below is recovered from the previous RTI "Warm, Refined Craftsmanship" design handoff. Verify its appearance against the latest approved screenshots during visual QA; do not silently change token values.
- Old documents containing **four service cards, three reference previews, the RTI acronym logo, or Libre Baskerville headings are superseded** by later decisions.
- When imagery, logo artwork, final copy, or a screenshot is missing, flag it for the owner; do not improvise a replacement.

## Color palette

The actual source of truth for these colors in code is the `@theme` block in `src/routes/layout.css` (Tailwind CSS v4).

| Design role | Hex | Tailwind utility example |
| --- | --- | --- |
| Page background | `#EDE4D8` | `bg-rti-background` |
| Light surface / cards | `#F6EFE6` | `bg-rti-surface` |
| Alternate sand surface | `#E4D4BF` | `bg-rti-surface-alt` |
| Dark header | `#232213` | `bg-rti-dark` |
| Olive supporting areas | `#484730` | `bg-rti-olive` |
| Plum action / accent | `#6C3E53` | `bg-rti-accent` |
| Plum hover | `#563044` | `hover:bg-rti-accent-hover` |
| Plum active | `#432535` | `active:bg-rti-accent-active` |
| Primary text | `#302C25` | `text-rti-text-primary` |
| Secondary text | `#514B41` | `text-rti-text-secondary` |
| Light text on dark surfaces | `#F6EFE6` | `text-rti-text-inverse` |
| Subtle decorative border | `#C7B9AA` | `border-rti-border-subtle` |

The plum is a **restrained accent**, not a dominant background. `border-subtle` is decorative, **not** a body-text color or a guaranteed sufficiently contrasted control boundary. Test contrast in the actual UI.

## Typography

- Body, navigation, labels and controls: **Noto Sans**. Body typically 400; supporting emphasis 500; navigation/buttons 600.
- Hero, section and service headings: **Noto Serif**, generally 700.
- Tailwind: `font-sans` and `font-serif`; the CSS theme maps these to the approved families with fallbacks.
- Use Finnish diacritics correctly (ä, ö, å), appropriate line height and responsive line breaks.
- **Font files are not bundled yet**: theme names/fallbacks are configured, but Noto is not guaranteed to render until licensed font files are supplied and loaded. Prefer locally hosted font assets before final visual QA. Do not claim font fidelity before that is done.
- Use the approved full-name logo SVG; **do not render the brand mark as ordinary heading text**.

## Homepage visual direction

**Warm, Refined Craftsmanship:** honest, grounded, welcoming. Earthy light sections, dark warm-olive navigation, calm spacing, readable typography, genuine work photography and small plum accents. No generic contractor stock photos, decorative startup gradients, fake claims or flashy motion.

Homepage section order:
1. Header and navigation
2. Hero — approved evening terrace/pergola photograph, readable left gradient, “Rakennetaan parempaa arkiympäristöä.” and “SOITA MIKOLLE” action with verified telephone link
3. Services — **three** previews
4. References — **four** real work previews
5. About Mikko — genuine content and approved photograph
6. Footer

The eventual site navigation labels are **ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS**, but only the homepage is in scope today. Do not create links that pretend unbuilt pages work; the temporary treatment needs owner approval.

## Responsive references and craftsmanship

- **390px mobile:** primary narrow-screen treatment, compact header and mobile navigation.
- **768px tablet:** portrait layout.
- **1440px desktop:** primary composition, 900px initial viewport height with vertical scrolling beyond it.
- **1920px wide desktop:** centered layout, previously targeted around a 1360px content max-width.
- Also review **320px** for usability/no unintended horizontal overflow and intermediate widths. These are QA widths, **not mandatory CSS breakpoints**.
- Verify hero crops, spacing rhythm, heading wrapping, readable contrast, touch targets, keyboard focus, navigation states and reduced-motion behavior. Adapt intentionally rather than cloning screenshots at rigid widths.

## Reference files and assets — not yet imported

Store final review-only screenshots in `docs/design/references/` (390 / 768 / 1440 / 1920). Store real website-ready files in `static/brand/`, `static/images/` and optionally `static/fonts/`.

These locations are **planned, not claims that the files already exist**. Do not start design-fidelity implementation until the source screenshots and required approved assets are actually accessible in the working project. Do not copy any TopHat manifests, workflow rules or validation files here.
