/**
 * Dealer segmentation: places each dealer in a revenue × growth quadrant
 * (Vainu figures) and gives each quadrant its own campaign playbook.
 *
 * The thresholds and playbook values are demo assumptions to tune with the brand.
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

export interface QuadrantPlaybook {
  quadrant: DealerQuadrant;
  label: string;
  /** One line on what the quadrant means */
  meaning: string;
  /** Rollout wave: 1 goes first */
  wave: 1 | 2 | 3;
  /** Dealer commission on attributed upgrade sales */
  commissionRate: number;
  /** What the brand offers this group */
  offer: string;
  /** Angle of the message the dealer sends */
  messageAngle: string;
}

export const PLAYBOOKS: Record<DealerQuadrant, QuadrantPlaybook> = {
  partner: {
    quadrant: "partner",
    label: "Partner first",
    meaning: "Large and growing",
    wave: 1,
    commissionRate: 0.3,
    offer: "First access to the campaign, standard commission, brand-made install video.",
    messageAngle: "Lead with the upgrade itself: a two-minute install and an audible step up.",
  },
  rising: {
    quadrant: "rising",
    label: "Rising",
    meaning: "Small but growing fast",
    wave: 2,
    commissionRate: 0.35,
    offer: "Higher commission plus co-marketing: shared social post and in-store card.",
    messageAngle: "Personal note from the store owner; invite to a listening session.",
  },
  hold: {
    quadrant: "hold",
    label: "Hold",
    meaning: "Large but flat",
    wave: 2,
    commissionRate: 0.3,
    offer: "Standard commission; the campaign is used to restart sell-through.",
    messageAngle: "Remind owners what their turntable can still become.",
  },
  watch: {
    quadrant: "watch",
    label: "Watch",
    meaning: "Small and flat or shrinking",
    wave: 3,
    commissionRate: 0.25,
    offer: "Template only, no extra spend.",
    messageAngle: "Short service note with the upgrade link.",
  },
};

export const QUADRANT_ORDER: DealerQuadrant[] = ["partner", "rising", "hold", "watch"];
