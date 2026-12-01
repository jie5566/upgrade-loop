# AGENTS.md — Transparent `upgrade-loop` Project Guide

This repository builds **`upgrade-loop`** (Transparent's digital product card and modular upgrade experience) using the **Transparent Design System** extracted from `https://transpa.rent/` and synced with Stitch project `upgrade-loop` (`9059860485795982093`, Design System `assets/4671168636993414257`).

## Source of Truth (Read Before Writing Any UI)
1. **Design Specification:** `.stitch/DESIGN.md`
2. **Visual Specimen Reference:** `.stitch/designs/ui-kit-specimen.png` and `.stitch/designs/ui-kit-specimen.html`
3. **Design Tokens & Core Styles:** `src/styles/tokens.css` and `src/styles/transparent-ui.css`
4. **Reusable UI Primitives:** `src/components/ui/` (`DotMatrixButton`, `DotIconButton`, `SolidButton`, `UnderlineInput`, `HairlineSelect`, `ProductPlinthCard`, `SpecAccordion`, `PipeList`)

## Non-Negotiable Visual Rules
- **Always reuse `src/components/ui/` primitives and `src/styles/tokens.css` variables** before writing custom CSS or one-off components.
- **Zero-radius brutalist geometry:** Strictly `border-radius: 0px` on all buttons, cards, inputs, selects, modals, and containers. Never introduce `rounded-*` classes, pill badges, or drop shadows (`box-shadow: none` everywhere).
- **Canvas vs. Surface polarity:** Page canvas is pure white (`#ffffff`, `--color-canvas`). Product plinths, catalog headers, and footers are flat borderless studio plaster (`#f9f9f9`, `--color-plinth`) separated by crisp `15px` (`--gutter`) white channels. Never invert this relationship.
- **Strictly achromatic chrome:** Use only `#ffffff`, `#f9f9f9`, `#eeeeee`, `#dadada`, `#cccccc`, `#777777`, `#242424`, `#111111`, and `#000000` for UI chrome. Reserve `#ff0000` strictly for red hardware finish swatches.
- **Signature Dot-Matrix Interactive Buttons:** Use `DotMatrixButton` (`.grid-interactive.btn-dot-matrix.grid-spin-25` — transparent fill, zero solid border, 5 top + 5 bottom `2px` black dots, clockwise dot glide on hover) for card `Explore` actions and secondary interactive controls. Use `DotIconButton` (4 corner `2px` dots) for square icon controls. Use `SolidButton` (`#000000` fill, `#eeeeee` text, `0px` radius) for primary purchase/submit CTAs.
- **Typography & Case Discipline:**
  - Display / Headlines / CTAs: `--font-display` (`Grtsk Tera` with fallback `Syne` / `Montserrat`), tight `line-height: 1` on headings (`40px` H1, `34px` H2, `21px` H3, `17px` price).
  - Body / Nav / Metadata: `--font-body` (`Grtsk Exa` with fallback `Archivo Narrow` / `Inter`), generous `line-height: 1.7` (`15px / 25.5px`) on body copy, `1.3` on nav (`18px`), `1.0` on card metadata (`13px`).
  - Keep headings, navigation, and button labels in **sentence case** (`All products`, `Add to Cart`, `Explore`, `Modular System`). Only the `TRANSPARENT` wordmark and technical accordion headers (`CONNECTIVITY`, `MODULAR UPGRADES`) are uppercase.
- **Inline Metadata:** Use `PipeList` (`|`) with `1px solid #000000` active underline for finish selectors, breadcrumbs, and trust specs — never chips or rounded pills.
