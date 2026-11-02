# Issue #23 — Services editorial refinement

The owner approved the four-stage responsive composition after reviewing smaller and wide desktop widths. The subsequent card refinement retains that layout: stacked cards below 40rem, 2 × 2 from 40rem, four cards below the introduction from 64rem, and introduction left / four cards right from 96rem. The existing 1360px content cap, gutters and introduction width remain unchanged. At 1440px the introduction still sits above the cards; the editorial variant starts at 1536px.

## Card refinement

- One data-driven inline SVG rendering path replaces category-specific markup. Home, roof truss, hammer and fence icons use a common 24-unit viewBox, 36px rendered size, 1.5-unit strokes and round caps/joins. Decorative SVGs remain hidden from assistive technology and unfocusable.
- Existing olive, secondary earth and plum tokens provide restrained icon variation. The warm surface token remains unchanged; decorative borders use the existing subtle-border token at 50% opacity. No new palette values or dependencies were introduced.
- Cards use consistent 24px padding, 20px from icon to title and 8px from title to description. Natural flex content replaces shared internal subgrid rows so longer titles do not pull neighbouring descriptions away from their headings. Cards retain equal height within each grid row. The wide-desktop list aligns to the start to avoid stretching internal content to match the introduction's height.
- Per the owner's follow-up, all four original Stitch categories and descriptions now appear as development placeholders: Remontit, Rakentaminen, Korjaukset, and Terassit & pihatyöt. The Stitch introduction is restored. One visible notice identifies every text and service name as draft content awaiting Mikko's confirmation.

This supersedes the initial implementation's neutral fourth-service reservation **only for development presentation**. The visual direction and responsive composition are approved; the exact category names, descriptions, editorial heading and introductory claims are not verified business facts. Mikko must confirm all content before publication. No service links, buttons or routes were added. Issue #4 retains factual completion and Issue #6 retains comprehensive QA.

## Verification

- Re-inspected the original desktop, tablet and mobile Stitch screenshots.
- Rendered the four SVG definitions together in a temporary standalone contact sheet with Inkscape and visually inspected their geometry, relative size, strokes and colors. This was icon-only inspection, not a browser or responsive page check.
- `pnpm check`: passed; zero errors and warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed; static output generated.
- `git diff --check`: passed.
- Browser discovery returned no available browsers. No rendered page viewport, text zoom, overflow, keyboard or touch QA was performed in this session.

Owner visual/manual review remains required for the latest cards and longer copy at 390, 768, 1280, 1440 and 1920px, plus 320px fallback, 1024px, 1360px, 1536px and immediately around the 640/1024/1536px transitions. Check wrapping, icon weight, natural card heights, surface/border harmony and text zoom/reflow. Leave PR #24 open and unmerged until explicit owner approval; do not close Issue #23 automatically.
