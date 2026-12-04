# Upgrade Loop 2.0

**Privacy-first AI Sales Agent for Dealer Networks**
*Turn products you've already sold into your next sale.*

Built for the Stockholm Sales Hackathon (December 2026) using the Placeholder Design System (`.stitch/DESIGN.md`).

> **Data:** Dealer company figures (revenue, growth, margin, staff) are real, from Vainu (queried 2026-12-03, `src/data/vainuDealers.ts`). Customer orders, dealer reports and attributed orders are synthetic.
>
> **Disclaimer:** Independent Hackathon concept. Not an audited production system.
>
> **Brand:** the demo brand is a generic premium speaker company (`src/config/brand.ts`), so any premium hardware startup selling through dealers can see itself in it. The case was inspired by Transparent (Stockholm); the example dealer network is that brand's public Swedish showroom list.

## Who uses what

| Who | Role | Surface |
|---|---|---|
| Brand (a premium speaker company) | The paying customer | Brand Cloud: upgrades, campaigns, dealer network planning, results |
| Dealer (store) | Invited by the brand, free, no account | Dealer Local: opened from a campaign link, used per campaign |
| End customer | Receives the dealer's message | Consumer Landing: upgrade page and checkout |

The app opens on a demo sign-in page with two doors: **Sign in to Brand Cloud** (Brand Cloud) or **Open as this store** (dealer portal for one store). Each door has its own header and navigation; a store never sees other stores or the brand's planning views. Consumer pages have no navigation and are opened from a store's link.

Sign-in is simulated, with no passwords. Brand staff choose company single sign-on, an email link or a passkey. Stores arrive from the invitation (code pre-filled) and confirm with a one-time code. Reference Audio and Nordiska Galleriet have co-branded sign-in pages and portals with original demo marks and colours (`src/data/dealerBrands.ts`); other stores use the plain Upgrade Loop look.

## Architecture

- **Brand Cloud (`src/views/BrandCloudView.tsx`)** — Publish deterministic compatibility rules, manage modular upgrade campaigns, generate zero-PII message templates, view dealer-approved aggregate counts (`Unknown` for non-participating stores), and track attributed orders & commissions.
- **Dealer Network (`src/views/DealerNetworkView.tsx` + `src/engine/dealerSegments.ts`)** — Places the example brand's 14 Swedish stockists and 20 prospect hi-fi stores on a revenue × growth quadrant using Vainu data. The quadrant is brand-only planning: it sets who is invited first and what support the brand puts in (launch first, co-market, reactivate, self-serve). Every dealer earns the same 30% commission, and dealers never see their quadrant. "Launch tiered campaign" writes the rollout to the cloud store.
- **Dealer Local (`src/views/DealerLocalView.tsx` + `src/engine/localMatcher.ts`)** — Zero-install, offline-ready browser tool. Parses CSV/XLSX in browser RAM (via lazy-loaded SheetJS), evaluates deterministic compatibility rules, estimates expected sales & dealer commission, renders personalized messages locally, exports outreach CSV, and purges customer RAM before optional explicit submission of an anonymized 5-field summary.
- **Consumer Landing (`src/views/ConsumerLandingView.tsx`)** — Mobile-first product-page-style upgrade page loaded via non-PII dealer attribution links (`?view=consumer&dealer=...&campaign=...`), with compatibility verification, installation steps, and simulated checkout with idempotent order attribution.

## Quick Start

```bash
npm install
npm run dev
```

Or build and preview the production bundle:

```bash
npm run build
npm run preview
```
