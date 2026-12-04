/**
 * Co-branded store portals (demo).
 *
 * Two stores get their own sign-in page and portal look, so staff recognise
 * their own store when they open the brand's invitation. The marks and colours
 * here are ORIGINAL demo placeholders, not the stores' real logos or brand
 * identities. In production each store uploads its own logo and colours.
 *
 * The Upgrade Loop frame (Placeholder design system) stays the same; only the
 * store band, mark, colours and display face change.
 */

import type React from "react";

export interface DealerBrandTheme {
  dealerId: string;
  /** Letters for the monogram mark */
  monogram: string;
  /** Shape of the mark */
  markShape: "square" | "circle";
  /** Short line under the store name on the sign-in page */
  tagline: string;
  /** Store band background and text */
  bandBg: string;
  bandFg: string;
  /** Muted text on the band */
  bandMuted: string;
  /** Store accent, used for the mark and the store's own primary button */
  accent: string;
  accentFg: string;
  /** Display face for the store name */
  displayFont: string;
  /** How the store greets its staff */
  greeting: string;
  /** Name and role of the demo staff member who signs in */
  staffName: string;
  staffRole: string;
  /** Pre-filled demo invitation code and one-time code */
  invitationCode: string;
  oneTimeCode: string;
  /** Store email the one-time code is "sent" to (placeholder domain) */
  storeEmail: string;
}

export const DEALER_BRANDS: DealerBrandTheme[] = [
  {
    dealerId: "dlr-ref-audio",
    monogram: "RA",
    markShape: "circle",
    tagline: "Hi-fi specialists, Stockholm",
    bandBg: "#14181c",
    bandFg: "#f1ede4",
    bandMuted: "#9aa1a8",
    accent: "#c9a96e",
    accentFg: "#14181c",
    displayFont: '"Jost", "Noto Sans SC", system-ui, sans-serif',
    greeting: "Good to see you back in the listening room.",
    staffName: "Maja Ek",
    staffRole: "Store manager",
    invitationCode: "RA-7Q4K-STYLUS20",
    oneTimeCode: "482 915",
    storeEmail: "store@referenceaudio.demo",
  },
  {
    dealerId: "dlr-nordiska-galleriet",
    monogram: "NG",
    markShape: "square",
    tagline: "Design and interiors, Stockholm",
    bandBg: "#ece6dc",
    bandFg: "#2b2620",
    bandMuted: "#7a7064",
    accent: "#3d5a4a",
    accentFg: "#ffffff",
    displayFont: '"DM Serif Display", Georgia, "Noto Sans SC", serif',
    greeting: "Welcome to the Speaker Company programme for our showroom.",
    staffName: "Johan Dahl",
    staffRole: "Category lead, audio",
    invitationCode: "NG-2M8P-STYLUS20",
    oneTimeCode: "730 264",
    storeEmail: "audio@nordiskagalleriet.demo",
  },
];

export const brandFor = (dealerId: string): DealerBrandTheme | undefined =>
  DEALER_BRANDS.find((b) => b.dealerId === dealerId);

/** CSS custom properties for a store-themed region */
export const themeStyle = (t: DealerBrandTheme): React.CSSProperties =>
  ({
    "--store-bg": t.bandBg,
    "--store-fg": t.bandFg,
    "--store-muted": t.bandMuted,
    "--store-accent": t.accent,
    "--store-accent-fg": t.accentFg,
    "--store-font": t.displayFont,
  }) as React.CSSProperties;

/** Plain Upgrade Loop look for stores without their own theme. */
export const fallbackBrand = (dealer: { id: string; name: string; city: string }): DealerBrandTheme => ({
  dealerId: dealer.id,
  monogram: dealer.name
    .split(/[\s&-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join(""),
  markShape: "square",
  tagline: dealer.city,
  bandBg: "#f9f9f9",
  bandFg: "#000000",
  bandMuted: "#6e6e6e",
  accent: "#000000",
  accentFg: "#eeeeee",
  displayFont: '"Jost", "Noto Sans SC", system-ui, sans-serif',
  greeting: "Speaker Company has invited your store to an upgrade campaign.",
  staffName: "Store staff",
  staffRole: "Staff",
  invitationCode: "UL-DEMO-STYLUS20",
  oneTimeCode: "000 000",
  storeEmail: "store@dealer.demo",
});
