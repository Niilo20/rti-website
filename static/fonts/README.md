# Bundled Noto fonts

These fonts are licensed under the SIL Open Font License, Version 1.1.
Keep the corresponding original copyright and license notice with every
distribution, including the generated static website:

| Bundled file              | Notice                              | Embedded identity              |
| ------------------------- | ----------------------------------- | ------------------------------ |
| `NotoSans-Regular.woff2`  | [Noto Sans OFL](NotoSans/OFL.txt)   | `2.015;GOOG;NotoSans-Regular`  |
| `NotoSans-Italic.woff2`   | [Noto Sans OFL](NotoSans/OFL.txt)   | `2.015;GOOG;NotoSans-Italic`   |
| `NotoSerif-Regular.woff2` | [Noto Serif OFL](NotoSerif/OFL.txt) | `2.015;GOOG;NotoSerif-Regular` |

## Sources and verification (19 November 2026)

The notices are unedited copies of the corresponding Google Fonts files at
commit `8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5`:

- [Noto Sans OFL.txt](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/OFL.txt)
- [Noto Serif OFL.txt](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoserif/OFL.txt)

Both notices have SHA-256
`cee9892f9f0cc8fe882c9e9537ee6a89621d86ee7ceaf70b02e2b2b1c25c061a`.

All three bundled fonts contain this same copyright statement as the notices:

> Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic)

Their name-table license descriptions specify SIL Open Font License 1.1 and
link to `https://openfontlicense.org`. Their family/style names, version 2.015,
unique identifiers, copyright and license metadata match these upstream TTFs
at the same pinned Google Fonts commit:

- [NotoSans[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/NotoSans%5Bwdth%2Cwght%5D.ttf)
- [NotoSans-Italic[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notosans/NotoSans-Italic%5Bwdth%2Cwght%5D.ttf)
- [NotoSerif[wdth,wght].ttf](https://github.com/google/fonts/blob/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/notoserif/NotoSerif%5Bwdth%2Cwght%5D.ttf)

Read-only FreeType inspection also confirmed matching creation/modification
timestamps, variable-axis tables (`fvar`), and Unicode character sets: 3,094
characters for Sans regular, 3,091 for Sans italic, and 2,965 for Serif regular.

### Provenance limitation

[PR #10](https://github.com/VesaMalaska/rti-website/pull/10) describes the bundled
WOFF2 files as locally converted. They entered the main history in commit
`1b2101beb3ba73c628311ecfbc64b25a5b1c890e`; neither the original input TTFs nor
the download URLs, conversion tool/version or command were recorded there.

The pinned TTFs above are verified upstream references for the embedded identity
and corresponding notices, **not proven exact conversion inputs**. The bundled
files have fewer glyphs (4,503 / 4,459 / 3,784 versus 4,515 / 4,526 / 3,830),
and several internal tables differ despite identical Unicode coverage. This
comparison does not establish when or how those differences arose. Owner
confirmation of the original inputs/conversion remains needed to close that
provenance uncertainty. No font was converted, subsetted or replaced for #79.

## Bundled file checksums (SHA-256)

```text
bedcf8859bf1c2cddae27adb9c17e47d8d9dbfc077300eb32e28d7c889850b6d  NotoSans-Regular.woff2
92b784124963b6ec123ddc4a94d9efcbab8ddeb4865ce1d0bcd30a4cfd1db78d  NotoSans-Italic.woff2
2c329dd933c5f0c86937f8aa8d0de8855b5e806c6d3c617ca2f4ecef40c8943e  NotoSerif-Regular.woff2
```

## Distribution

The existing static adapter copies `static/fonts/` to `build/fonts/` during
`pnpm build`, including this record and both notices. Their site paths are
`/fonts/NotoSans/OFL.txt` and `/fonts/NotoSerif/OFL.txt`. Preserve these files
alongside the WOFF2 assets when packaging the build. Recheck provenance and
notices if a font asset is replaced.
