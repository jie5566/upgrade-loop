# AGENTS.md — `upgrade-loop` Project Guide

This repository builds **`upgrade-loop`**, a sales tool that helps premium hardware brands sell modular upgrades through their dealer network. The demo brand is a generic premium speaker company: its name lives in `src/config/brand.ts`; never hard-code a real brand name in the UI. The UI uses the **Placeholder Design System** (the user's own Claude design system). It replaced an earlier extraction of a real brand's website on 2026-12-04.

## Source of Truth (Read Before Writing Any UI)
1. **Design specification:** `.stitch/DESIGN.md`
2. **Tokens:** `src/styles/tokens.css` (full token file: `.stitch/placeholder-tokens.json`)
3. **Component styles:** `src/styles/placeholder-components.css` (`ds-*` classes) and `src/styles/transparent-ui.css` (`t-*` app primitives)
4. **Reusable UI primitives:** `src/components/ui/` (`DashButton`, `DashIconButton`, `SolidButton`, `UnderlineInput`, `HairlineSelect`, `ProductPlinthCard`, `SpecAccordion`, `PipeList`). `DotMatrixButton` / `DotIconButton` are legacy aliases of the dash buttons.
5. **Old reference (superseded):** `.stitch/designs/ui-kit-specimen.*`

## Non-Negotiable Visual Rules
- **Reuse `src/components/ui/` primitives and `tokens.css` variables** before writing custom CSS.
- **Square everywhere:** `border-radius: 0`. No shadows, no gradients. Elevation comes only from tonal steps (`surface` → `surface-plinth` → `ink`).
- **Achromatic chrome:** `#ffffff`, `#f9f9f9`, `#eeeeee`, `#eaeaea`, `#dadada`, `#6e6e6e`, `#242424`, `#111111`, `#000000`. Colour comes from product photography and finish swatches.
- **One rust key button per screen** (`SolidButton variant="key"`, `#a4472b`), only on the action that commits a decision. Never use rust for text, links, badges, charts or errors. Errors use `#ba1a1a` with an icon and words.
- **Dash frame:** `DashButton` (ten 6 × 2px dashes, run clockwise on hover) for exploring and secondary actions; solid ink `SolidButton` for transactions.
- **Type:** Jost (`--font-display`) for headlines, labels, buttons, eyebrows and prices; Inter (`--font-body`) for reading text; JetBrains Mono (`--font-mono`) for figures, dimensions and specs; Noto Sans SC for Chinese. Headlines regular or medium, never bold. One 40px display headline per page.
- **Case:** sentence case for headlines, buttons and nav. UPPERCASE only for eyebrows and the wordmark, always letter-spaced.
- **Inline metadata:** pipe-separated (`PipeList`), never chips or pills.
- **Copy:** calm, factual, specific. No emoji, no exclamation marks. Prices as `12 000 kr` or `12 000 SEK` with tabular numerals.

## Product rules
- The brand is the customer and uses Brand Cloud. Dealers are invited users of Dealer Local (free, per campaign). Consumers only see the landing page.
- Dealer segmentation (`src/engine/dealerSegments.ts`) is brand-only planning. It may change invitation order and brand support, never a dealer's commission, and it is never shown in Dealer Local or Consumer Landing.

- Sign-in is simulated (`BrandLoginView`, `DealerLoginView`): no password fields, no real accounts, demo codes pre-filled.
- Co-branded stores (`src/data/dealerBrands.ts`): store colours, mark and display face are allowed ONLY inside store regions (`--store-*` variables: store band, store mark, store primary button). Marks are original demo placeholders; never copy a real store's logo or brand identity.

## Data rules
- Dealer company figures (revenue, growth, margin, staff) come from **Vainu**, queried 2026-12-03, stored as a snapshot in `src/data/vainuDealers.ts`. Always show the source and date next to them.
- Customer orders, aggregate reports and attributed orders remain **synthetic demo data**.
