# Placeholder Design System — Upgrade Loop

> Source: Claude Design System artifact "Placeholder" (version 1), the user's own system.
> Tokens: `src/styles/tokens.css` (CSS) and `.stitch/placeholder-tokens.json` (full token file).
> Components: `src/styles/placeholder-components.css` (`ds-*` classes) and `src/components/ui/`.
> This replaces an earlier extraction of a real brand's website (dot-matrix buttons, Grtsk fonts).

Placeholder is a monochrome, square system for a hardware brand that sells repairable, upgradeable objects. The interface recedes like a white gallery wall so product photography carries the colour. One rust key colour marks the moment a person commits to a decision. Nothing else in the UI is coloured.

`Placeholder` is a stand-in name; replace the wordmark and product names when the brand is named.

## Content fundamentals

- Sentence case for headlines, buttons and nav ("Add to cart", "All products"). UPPERCASE only in `eyebrow` and `wordmark`, always letter-spaced.
- Calm, factual and specific. Describe materials, dimensions and repairability, never hype: "Every component can be upgraded, repaired or recycled."
- Separate inline metadata with pipes: `Free shipping | Ships in 2–5 days | 2-year warranty included`. Breadcrumbs and finish pickers use the same pipe rhythm.
- Prices are Swedish style with a thin space and `kr` (`12 000 kr`), set in `price` with tabular numerals.
- Write technical facts in mono (`spec`): `431 × 333 × 186 MM`, `MOD-01`, `01/03`.
- No emoji. No exclamation marks.
- Chinese copy uses `cjk-body` / `cjk-headline` (Noto Sans SC). Never letter-space Chinese text.

## Colour

- The UI is achromatic: `surface` canvas, `surface-plinth` tiles, `surface-mist` and `hairline` for quiet structure, `silver` for disabled and select borders, and `ink` for type, primary buttons, underlines and the dash frame.
- Muted text is `text-muted` on `surface` or `surface-plinth`. `text-placeholder` is only for input placeholders.
- **Key colour — `key-rust`.** Use it at most once per screen, only on the action that commits a decision: *Place order*, *Confirm upgrade*, *Book repair*, *Submit*. Its hover state is `key-rust-press`, and its label is `on-key`.
  - Never use rust for links, icons, text, badges, prices, sale tags, hover tints, illustrations or section backgrounds.
  - Never use rust for errors. Errors use `error` with an icon and a sentence, so the two reds are never read as each other.
  - If a screen has no real decision, it has no rust.
- Colour comes from photography and finish swatches, not from UI chrome.

## Type

- **Jost** (`display`) is the hard geometric voice: wordmark, headlines, labels, buttons, eyebrows and prices. **Inter** (`body`) is for reading text, form values and captions. **JetBrains Mono** (`mono`) is for dimensions, serials and spec annotations. **Noto Sans SC** (`cjk`) is for Chinese and is already the fallback inside the `display` and `body` stacks.
- Scale: `display-lg` 40/48 → `headline-md` 32/40 → `headline-sm` 22/28 → `price` 20/24 → `label-md` 14/20 → `label-sm` 12/16 → `eyebrow` 11/16. Body text: `body-lg` 16/26, `body-md` 14/22, `caption` 12/17.
- One `display-lg` per page. Keep headlines at regular or medium weight, never bold.
- All four families are SIL Open Font License 1.1, free for commercial use, embedding and self-hosting. Load them from Google Fonts (see `components/bundle.css`) or self-host the same files.

## Shape, space and layout

- Square everywhere: `radius-none`. No shadows. No gradients. Elevation comes only from tonal steps (`surface` → `surface-plinth` → `ink`).
- Rhythm is built on `gutter` (15px): plinths sit on 15px white channels, the page margin is `margin` (30px), and sections are at least `section` (56px) apart.
- Use a 3-column product gallery on desktop and 2-column splits for detail and story pages. Centre brand and editorial content; left-align catalog controls, specs and forms.
- Borders are `hairline-weight` (1px). A focused input underline thickens to 2px. Focus rings are a solid 2px `ink` ring offset 3–4px (`surface` on ink panels).

## The dash frame

- The quiet, secondary controls (`DashButton`, `IconButton`, accordion corners) have no border. They are framed by short dashes, `dash-length` × `dash-weight` (6 × 2px), that read like a broken line.
- On a button, ten dashes ride the edge, turning as they pass a corner: horizontal on the top and bottom, vertical on the sides. On hover or keyboard focus they run clockwise around the button, one lap per 6s. When the pointer leaves they stop where they are, with no snap back. Under `prefers-reduced-motion` they never move.
- The icon button uses four dashes at the edge midpoints, one lap per 4s.
- Use the dash frame for exploring and secondary actions (*Explore*, *Configure*). Use solid `ink` buttons for transactions, and the rust key button for the one commit.

## Motion

- Colour changes: 150ms. Dash runs: linear. Nothing bounces, fades in on scroll or parallaxes.

## Iconography

- Material Symbols Outlined (Apache 2.0), weight 300, optical size 20, at 15–18px in `ink` or `ink-charcoal`. Use a single line style and no filled icons, except the rating ★ glyph.
- No logo yet: set the name in `wordmark` (Jost, uppercase, 0.35em tracking).

## Imagery

- Use studio cut-outs on `surface-plinth`, tactile close-ups and exploded modular diagrams. Shoot in daylight with neutral backgrounds. Colour lives in the product finish.

## Token quick reference

| Token | Value | Use |
|---|---|---|
| `surface` | `#ffffff` | Page canvas |
| `surface-plinth` | `#f9f9f9` | Plinths, banners, footer |
| `surface-mist` | `#eeeeee` | Label on ink buttons, inverse hover |
| `hairline` | `#eaeaea` | 1px dividers |
| `silver` | `#dadada` | Select border, disabled |
| `ink` | `#000000` | Type, primary buttons, underlines, dash frame |
| `ink-carbon` | `#111111` | Ink hover, dark panel |
| `ink-charcoal` | `#242424` | Input text |
| `text-muted` | `#6e6e6e` | Metadata, eyebrows, captions |
| `key-rust` / `key-rust-press` | `#a4472b` / `#8f3a22` | The one commit button per screen |
| `error` | `#ba1a1a` | Validation only, with icon and words |

Type: Jost (display), Inter (body), JetBrains Mono (figures and specs), Noto Sans SC (Chinese).
Scale: 40/48, 32/40, 22/28, price 20/24, label 14/20 and 12/16, eyebrow 11/16, body 16/26 and 14/22, caption 12/17.
Spacing: 4, 8, gutter 15, 16, 24, margin 30, 32, section 56. Radius: 0 everywhere.

## Where the key colour is used in this app

| Screen | The one rust button |
|---|---|
| Brand Cloud · Campaigns | Publish campaign |
| Brand Cloud · Dealer Network | Launch tiered campaign |
| Dealer Local | Approve & submit summary |
| Consumer Landing | Simulate purchase |
