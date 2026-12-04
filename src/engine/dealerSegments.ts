/**
 * Dealer segmentation for the BRAND's own planning (Brand Cloud only).
 *
 * Places each dealer in a revenue × growth quadrant (Vainu figures). The quadrant
 * decides how the brand spends its own effort: who is invited first and what
 * support they get. It never changes what a dealer earns: every dealer gets the
 * same commission, and dealers never see their quadrant.
 *
 * Thresholds and support items are demo assumptions to tune with the brand.
 */

import type { VainuCompanySnapshot } from "../data/vainuDealers";

export type DealerQuadrant = "partner" | "rising" | "hold" | "watch";

export interface SegmentThresholds {
  /** Revenue split, million SEK */
  revenueMkr: number;
  /** Growth split, percent */
  growthPct: number;
}

export const DEFAULT_THRESHOLDS: SegmentThresholds = { revenueMkr: 30, growthPct: 10 };

export function quadrantOf(
  company: Pick<VainuCompanySnapshot, "revenueMkr" | "growthPct">,
  t: SegmentThresholds = DEFAULT_THRESHOLDS
): DealerQuadrant {
  const large = company.revenueMkr >= t.revenueMkr;
  const growing = company.growthPct >= t.growthPct;
  if (large) return growing ? "partner" : "hold";
  return growing ? "rising" : "watch";
}

/** Same commission for every dealer on attributed upgrade sales. */
export const STANDARD_COMMISSION_RATE = 0.3;

export interface QuadrantPlaybook {
  quadrant: DealerQuadrant;
  /** Brand-internal label: names the brand's action, not a grade of the dealer */
  label: string;
  /** One line on what the quadrant means */
  meaning: string;
  /** Rollout wave: 1 is invited first */
  wave: 1 | 2 | 3;
  /** What the brand puts in for this group */
  support: string;
  /** Angle of the message template the dealer receives */
  messageAngle: string;
}

export const PLAYBOOKS: Record<DealerQuadrant, QuadrantPlaybook> = {
  partner: {
    quadrant: "partner",
    label: "Launch first",
    meaning: "Large and growing",
    wave: 1,
    support: "First invitation, install video and stock reserved for launch week.",
    messageAngle: "Lead with the upgrade itself: a two-minute install and an audible step up.",
  },
  rising: {
    quadrant: "rising",
    label: "Co-market",
    meaning: "Small but growing fast",
    wave: 2,
    support: "Brand pays for co-marketing: shared social post, in-store card, listening evening.",
    messageAngle: "Personal note from the store owner; invite to a listening session.",
  },
  hold: {
    quadrant: "hold",
    label: "Reactivate",
    meaning: "Large but flat",
    wave: 2,
    support: "Staff briefing and demo kit so floor staff can show the upgrade again.",
    messageAngle: "Remind owners what their turntable can still become.",
  },
  watch: {
    quadrant: "watch",
    label: "Self-serve",
    meaning: "Small and flat or shrinking",
    wave: 3,
    support: "Ready-made template and link; no extra effort needed from the store.",
    messageAngle: "Short service note with the upgrade link.",
  },
};

export const QUADRANT_ORDER: DealerQuadrant[] = ["partner", "rising", "hold", "watch"];
