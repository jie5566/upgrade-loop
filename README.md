# Upgrade Loop 2.0

**Privacy-first AI Sales Agent for Dealer Networks**
*Turn products you've already sold into your next sale.*

Built for the Stockholm Sales Hackathon (December 2026) using the Placeholder Design System (`.stitch/DESIGN.md`).

> **Data:** Dealer company figures (revenue, growth, margin, staff) are real, from Vainu (queried 2026-12-03, `src/data/vainuDealers.ts`). Customer orders, dealer reports and attributed orders are synthetic.
>
> **Disclaimer:** Independent Hackathon concept. Not an official Transparent storefront or audited production system.

## Architecture

- **Brand Cloud (`src/views/BrandCloudView.tsx`)** — Publish deterministic compatibility rules, manage modular upgrade campaigns, generate zero-PII message templates, view dealer-approved aggregate counts (`Unknown` for non-participating stores), and track attributed orders & commissions.
- **Dealer Network (`src/views/DealerNetworkView.tsx` + `src/engine/dealerSegments.ts`)** — Places Transparent's 14 Swedish stockists and 20 prospect hi-fi stores on a revenue × growth quadrant using Vainu data. Each quadrant gets a playbook (rollout wave, commission, offer, message angle); "Launch tiered campaign" writes the rollout to the cloud store.
- **Dealer Local (`src/views/DealerLocalView.tsx` + `src/engine/localMatcher.ts`)** — Zero-install, offline-ready browser tool. Parses CSV/XLSX in browser RAM (via lazy-loaded SheetJS), evaluates deterministic compatibility rules, estimates expected sales & dealer commission, renders personalized messages locally, exports outreach CSV, and purges customer RAM before optional explicit submission of an anonymized 5-field summary.
- **Consumer Landing (`src/views/ConsumerLandingView.tsx`)** — Mobile-first Transparent PDP-style upgrade page loaded via non-PII dealer attribution links (`?view=consumer&dealer=...&campaign=...`), with compatibility verification, installation steps, and simulated checkout with idempotent order attribution.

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
