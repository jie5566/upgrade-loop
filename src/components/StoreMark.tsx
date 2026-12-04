import React from "react";
import type { DealerBrandTheme } from "../data/dealerBrands";

/** Original monogram mark for a co-branded store (demo placeholder, not a real logo). */
export const StoreMark: React.FC<{ theme: DealerBrandTheme; size?: number }> = ({
  theme,
  size = 56,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 56 56"
    role="img"
    aria-label={`${theme.monogram} mark`}
    style={{ display: "block", flex: "none" }}
  >
    {theme.markShape === "circle" ? (
      <>
        <circle cx="28" cy="28" r="27" fill="none" stroke={theme.accent} strokeWidth="2" />
        <circle cx="28" cy="28" r="21" fill="none" stroke={theme.accent} strokeWidth="0.75" />
      </>
    ) : (
      <rect x="1" y="1" width="54" height="54" fill={theme.accent} />
    )}
    <text
      x="28"
      y="34"
      textAnchor="middle"
      fontFamily={theme.displayFont}
      fontSize="18"
      letterSpacing="1"
      fill={theme.markShape === "circle" ? theme.accent : theme.accentFg}
    >
      {theme.monogram}
    </text>
  </svg>
);

/** Upgrade Loop's own small mark: a square loop of four dashes (Placeholder dash frame). */
export const LoopMark: React.FC<{ size?: number; color?: string }> = ({
  size = 20,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" style={{ display: "block", flex: "none" }}>
    <rect x="7" y="0" width="6" height="2" fill={color} />
    <rect x="18" y="7" width="2" height="6" fill={color} />
    <rect x="7" y="18" width="6" height="2" fill={color} />
    <rect x="0" y="7" width="2" height="6" fill={color} />
  </svg>
);
