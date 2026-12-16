# Design tokens — viming

- **Figma file:** [Viming](https://www.figma.com/design/6AYBwPs1M3wUeQzNBHCTL8/Viming) — page `0:1`.
- **Extracted:** 2026-12-11 (Round 6 of `docs/spec/Kickoff.md`); consolidated into this file on 2026-12-15.
- **Tool:** Figma node data read during Round 6. No new extraction was made for this file; the values below mirror the implemented theme in [`src/styles.css`](../../src/styles.css).
- **Plan limitation:** variables are Enterprise-only, and a View seat has 20 requests per month on tier 1. The file is a high-fidelity wireframe, not a published design system.

Every token is defined once in [`src/styles.css`](../../src/styles.css): `:root` holds the light values and `[data-theme='dark']` overrides the same custom properties. Component CSS consumes `var(--token)` only; no colour literal appears outside the theme file, except `transparent`.

## Typography

| Use                               | Family         | Weight  | Size      | Tracking | Code            |
| --------------------------------- | -------------- | ------- | --------- | -------- | --------------- |
| Group title (stage)               | Source Serif 4 | 400     | 48px      | .08em    | `--ui-font`     |
| Section title (Groups, Results)   | Source Serif 4 | 400     | 24px      | .08em    | `--ui-font`     |
| Dialog title                      | Source Serif 4 | 400     | 36px      | 0        | `--ui-font`     |
| `Exercise:` line, bar, status     | Source Serif 4 | 300     | 24 / 16px | .08em    | `--ui-font`     |
| Cards and 16px controls           | Source Serif 4 | 300–400 | 16px      | .08em    | `--ui-font`     |
| Group and item names              | Source Serif 4 | 400     | 12px      | .08em    | `--ui-font`     |
| Group description                 | Source Serif 4 | 300     | 10px      | .08em    | `--ui-font`     |
| 12px labels (topbar, dialog, nav) | Source Serif 4 | 400     | 12px      | 0–.08em  | `--ui-font`     |
| Dialog values                     | Source Serif 4 | 900     | 16px      | 0        | `--ui-font`     |
| Editor, goal preview, `Buffer`    | Fragment Mono  | 400     | 12px      | 0        | `--editor-font` |

Fonts are self-hosted in `public/fonts` as woff2 (`latin` and `latin-ext`), with `font-display: swap` and fallbacks only for a failed load: `Georgia, serif` and `ui-monospace, monospace`.

## Colour

| Role                                   | Token              | Light     | Dark          | Code             |
| -------------------------------------- | ------------------ | --------- | ------------- | ---------------- |
| Page and column background             | `--bg`             | `#f5f5f5` | `#434343`     | `src/styles.css` |
| Topbar                                 | `--topbar`         | `#585858` | `#111111`     | `src/styles.css` |
| Surface (group card, item panel)       | `--surface`        | `#efefef` | `#2f2f2f`     | `src/styles.css` |
| Secondary action ("Reset data")        | `--surface-action` | `#ebebeb` | `#404040`     | `src/styles.css` |
| Random button                          | `--surface-random` | `#e8e8e8` | `#4d4d4d`     | `src/styles.css` |
| Control (nav, editor, segments, theme) | `--control`        | `#d9d9d9` | `#333333`     | `src/styles.css` |
| Group letter tile                      | `--letter`         | `#a6a6a6` | `#242424`     | `src/styles.css` |
| Challenge chip                         | `--chip`           | `#cecece` | `#383838`     | `src/styles.css` |
| Goal box                               | `--goal`           | `#dadada` | `#323232`     | `src/styles.css` |
| Goal inner                             | `--goal-inner`     | `#f8f8f8` | `#5c5c5c`     | `src/styles.css` |
| `Challenge:` bar                       | `--bar`            | `#ffffff` | `transparent` | `src/styles.css` |
| Result 1 / success                     | `--result-1`       | `#b1c8b2` | `#416143`     | `src/styles.css` |
| Result 2                               | `--result-2`       | `#b1c8c8` | `#537676`     | `src/styles.css` |
| Result 3                               | `--result-3`       | `#b6b1c8` | `#463f5e`     | `src/styles.css` |
| Dialog body                            | `--dialog`         | `#f5f5f5` | `#434343`     | `src/styles.css` |
| Dialog head                            | `--dialog-head`    | `#4c4c4c` | `#000000`     | `src/styles.css` |
| Dialog card                            | `--dialog-card`    | `#bebebe` | `#2b2b2b`     | `src/styles.css` |
| Border                                 | `--border`         | `#000000` | `#ffffff`     | `src/styles.css` |
| Text                                   | `--text`           | `#000000` | `#ffffff`     | `src/styles.css` |
| Difficulty dot                         | `--dot`            | `#d9d9d9` | `#838383`     | `src/styles.css` |
| Progress track                         | `--track`          | `#d9d9d9` | `#626262`     | `src/styles.css` |
| Progress fill                          | `--accent`         | `#89a3c9` | `#3e67a4`     | `src/styles.css` |
| Focus                                  | `--focus`          | `#3e67a4` | `#89a3c9`     | `src/styles.css` |
| Neutral hover                          | `--hover`          | `#e0e0e0` | `#4a4a4a`     | `src/styles.css` |
| Selected language (background)         | `--selected-bg`    | `#afafaf` | `#000000`     | `src/styles.css` |
| Text over the dialog head              | `--on-head`        | `#ffffff` | `#ffffff`     | `src/styles.css` |

`--selected-fg` does not exist. The selected language segment uses `--selected-bg` as background, `--text` as text and an inset 1px `--border`; the unselected segment uses `--control` with no border, and both segments always share the same size. In the dark theme the `Challenge:` bar is `transparent`.

## Shape and elevation

| Element               | Value                                                                 | Code              |
| --------------------- | --------------------------------------------------------------------- | ----------------- |
| Radius                | 0 on every rectangle                                                  | `src/app/app.css` |
| Editor frame          | 2px `--border`; the only external border preserved from the file      | `src/app/app.css` |
| Column dividers       | 1px inset `--border` between columns and above the results band       | `src/app/app.css` |
| Group and item panels | No external outline; one internal divider between tile/chip and panel | `src/app/app.css` |
| Dialog                | No external border; head is a 48px `--dialog-head` band               | `src/app/app.css` |
| Dialog backdrop       | `backdrop-filter: blur(3px)`, transparent background                  | `src/app/app.css` |
| Shadow                | None                                                                  | `src/app/app.css` |

Borders are collapsed and internal only. States the file does not draw follow the same palette: focus is `2px solid var(--focus)`, hover is `var(--hover)`, disabled is `opacity: .45`, the active group is a 2px inset `--border`, and the current item is a 2px inset `--border` plus `aria-current`.

## Spacing and geometry

| Element            | Measure                                                          | Code              |
| ------------------ | ---------------------------------------------------------------- | ----------------- |
| Reference frame    | 1280×832; the app fills `100dvh`                                 | `src/app/app.css` |
| Topbar             | 64px                                                             | `src/app/app.css` |
| Columns            | 320 / 640 / 320; each scrolls internally                         | `src/app/app.css` |
| Padding            | 32px (sidebar), 48px (stage and results)                         | `src/app/app.css` |
| Action buttons     | Fixed height (24 / 48 / 32), width by text, 12px lateral padding | `src/app/app.css` |
| Group card         | 256×86, 64px tile, 16px between cards                            | `src/app/app.css` |
| Challenge item     | 256×24, 28px pitch, list cap 220px                               | `src/app/app.css` |
| `Challenge:` bar   | 544px wide, minimum 37px, wraps and grows vertically             | `src/app/app.css` |
| Goal box           | 544×64, inner 512×32                                             | `src/app/app.css` |
| Stage navigation   | 32px height, width by text                                       | `src/app/app.css` |
| Editor             | 544px wide, content height up to 300px, then internal scroll     | `src/app/app.css` |
| Result card        | 224×54, 8px gap                                                  | `src/app/app.css` |
| Dialog             | 720px wide, 48px head                                            | `src/app/app.css` |
| Dialog card        | 128×48, 32px gap                                                 | `src/app/app.css` |
| Progress bar       | 688×8                                                            | `src/app/app.css` |
| Group progress row | 688×24, 28px pitch                                               | `src/app/app.css` |

Responsive bands: three columns at 1280 and above; sidebar plus a fluid stage with the result cards in a band between 1024 and 1279; stacked columns below 1024. The document never scrolls; each column scrolls inside the viewport.

## Icons and assets

| Asset          | Value                                               | Code                                       |
| -------------- | --------------------------------------------------- | ------------------------------------------ |
| Shuffle icon   | Inline SVG, 16px, `stroke: currentColor`            | `src/app/app.html`                         |
| Theme icon     | Inline SVG (sun/moon), 16px, `stroke: currentColor` | `src/app/app.html`                         |
| Icon package   | None; no icon library was added                     | `package.json`                             |
| Source Serif 4 | OFL-1.1, woff2 `latin` + `latin-ext`                | `public/fonts/source-serif-4-latin*.woff2` |
| Fragment Mono  | OFL-1.1, woff2 `latin` + `latin-ext`                | `public/fonts/fragment-mono-latin*.woff2`  |
| Font licence   | SIL Open Font License 1.1                           | `public/fonts/OFL.txt`                     |

Fonts are licensed assets: their origin and licence are recorded here and in [`docs/dependencies.md`](../dependencies.md).
