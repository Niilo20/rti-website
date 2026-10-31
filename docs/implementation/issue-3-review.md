# Issue #3 — header, navigation and hero review

Scope: homepage header and hero only. No other sections, routes, dependencies or test infrastructure were added.

## Owner decisions and design interpretation

- All five navigation labels appear. ETUSIVU resolves to `/`; the four future-page links use `href="#"`, prevent default activation and expose `aria-disabled="true"`. They deliberately remain in keyboard order for inspection.
- The hero CTA uses the owner-supplied temporary `+358401231234`. **Replace this number with Mikko's verified production number before publishing.** It is marked in source and in the CTA's accessible description.
- The supplied SVG is used intact. It contains an RTI emblem and the full name, conflicting with the older prohibition of the acronym in AGENTS.md. Latest main describes this as an approved asset, and the implementation request explicitly calls for existing assets; owner should confirm this asset in visual review. No alternate wordmark was invented.
- The approved intro is transcribed from the responsive screenshots: “Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla.”
- Mobile uses the supplied square image; tablet/desktop use the wide image. Each has AVIF → WebP → JPEG fallback. The decorative image has empty alternative text, explicit dimensions and high fetch priority, without lazy loading.
- The narrow reference's missing photograph is superseded by the explicit instruction to use the supplied mobile crop. CTA wording stays on one line where space permits instead of reproducing the reference's awkward split.
- No screenshot phone number, email, business ID or other unverified contact information is copied into the header/menu. The tablet menu's unverified contact/footer blocks are omitted.
- Header heights: 64px mobile, 76px tablet, 88px desktop; desktop compacts to 64px after 40px scrolling. Reserved document space prevents a content jump. Content width is capped at 1360px on wide screens.
- Existing local Noto font configuration and brand tokens are preserved. The original font license notices remain a pre-existing public-distribution requirement described in DESIGN.md.

## Verification

- `pnpm check`: passed, zero errors and warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed with adapter-auto's existing deployment-target notice.
- `git diff --check`: passed.
- Inspected all six source screenshots and both supplied image crops; verified image dimensions (1600 × 720 desktop, 720 × 720 mobile).
- Reviewed source for modal semantics, native Escape/focus containment, focus return, resize cleanup, overflow restoration, target sizes and reduced-motion handling.
- **Rendered/browser/manual interaction checks were not performed.** No browser surface is available in this session (`cua.getState()` returned no browsers; in-app browser creation reported unavailable). Source review and passing commands do not establish visual fidelity or accessibility acceptance.

## Required human review and manual QA

Review code and compare against the approved screenshots at 390/768/1280/1440/1920px, with 320px and intermediate widths. Check crops, text contrast, heading wraps, logo legibility, sticky scrolling, and 200% text zoom/reflow. Check keyboard and touch opening/closing, Escape, focus containment/return, page scroll restoration, resizing an open menu to desktop, and reduced-motion preferences. Verify that future links neither navigate nor jump to the page top. Inspect responsive image selection and fallback in browser tools.

Owner approval and manual QA are required before acceptance and merge. This PR does not mark the entire homepage or roadmap chunk accepted.
