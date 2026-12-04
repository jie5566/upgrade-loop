/**
 * Upgrade Loop 2.0 — Core Domain Types
 *
 * Architectural Boundary:
 * - Cloud entities (Product, Upgrade, CompatibilityRule, Dealer, Campaign,
 *   AggregateReport, AttributedOrder) contain ZERO customer PII.
 * - Local entities (LocalOrderRow, MatchedRecord) exist ONLY in browser RAM
 *   inside the Dealer Local module and are never persisted or transmitted.
 */

import type { VainuCompanySnapshot } from "../data/vainuDealers";
import type { DealerQuadrant } from "../engine/dealerSegments";

export type HardwareArtworkId =
  | "turntable"
  | "turntable-black"
  | "stylus-20"
  | "stylus-30"
  | "speaker-large"
  | "speaker-small"
  | "brutalist-speaker"
  | "wifi-module"
  | "bt-module"
  | "isolation-feet"
  | "light-speaker";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: "Turntable" | "Speaker" | "Audio Object";
  basePriceSek: number;
  defaultConfig: string;
  finishes: string[];
  artwork: HardwareArtworkId;
  summary: string;
}

export interface Upgrade {
  id: string;
  sku: string;
  name: string;
  category: "Stylus" | "Wireless Module" | "Acoustic Accessory" | "Power";
  priceSek: number;
  stockCount: number;
  artwork: HardwareArtworkId;
  shortBenefit: string;
  technicalSummary: string;
  installationSteps: string[];
  installationMinutes: number;
}

export interface CompatibilityRule {
  id: string;
  upgradeId: string;
  /** Product SKUs eligible for this rule */
  eligibleProductSkus: string[];
  /** Required existing configuration tokens (e.g., "OM5E", "GEN1-BT"). Empty means any known config. */
  requiredConfigTokens: string[];
  /** Tokens indicating the customer already has this upgrade or higher */
  alreadyUpgradedTokens: string[];
  /** Optional minimum months since purchase */
  minMonthsOwned?: number;
  explanation: string;
}

export interface Dealer {
  id: string;
  name: string;
  city: string;
  country: string;
  tier: "Flagship" | "Authorized" | "Concept Store";
  commissionRate: number; // e.g., 0.30 = 30%
  contactEmail: string;
  invitedCampaignIds: string[];
  /** Current stockist of the brand, or a prospect found in Vainu */
  relationship: "stockist" | "prospect";
  /** Revenue × growth quadrant from Vainu figures (see engine/dealerSegments.ts) */
  quadrant: DealerQuadrant;
  /** Company-level figures from Vainu (no personal data) */
  vainu: VainuCompanySnapshot;
}

export type CampaignTone =
  | "Scandinavian Minimalist"
  | "Audiophile Specialist"
  | "Warm Concierge";

export type CampaignStatus = "Draft" | "Active" | "Scheduled" | "Ended";

export interface MessageTemplate {
  subject: string;
  body: string;
  smsBody: string;
  generatedBy: "pre-generated" | "llm-api" | "custom";
  tone: CampaignTone;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  title: string;
  upgradeId: string;
  ruleId: string;
  priceSek: number;
  commissionRate: number;
  assumedConversionRate: number;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
  installNote: string;
  template: MessageTemplate;
  isDemoSimulated: true;
}

/**
 * Explicitly approved anonymized summary submitted by a dealer.
 * Never contains customer names, emails, phones, or order references.
 */
export interface AggregateReport {
  id: string;
  dealerId: string;
  campaignId: string;
  eligibleCount: number;
  unknownConfigCount: number;
  reportedSentCount: number;
  approvedAt: string;
  /** Minimum k-anonymity threshold note */
  anonymityVerified: boolean;
}

/**
 * Simulated attributed order from Consumer Landing Page checkout.
 * Uses dealerId + campaignId attribution token, never marketing list PII.
 */
export interface AttributedOrder {
  id: string;
  orderNumber: string;
  dealerId: string;
  campaignId: string;
  upgradeId: string;
  amountSek: number;
  commissionSek: number;
  fulfillmentChannel: "Dealer Webshop" | "Brand Fulfilled (Dealer Attributed)";
  status: "Confirmed" | "Pending";
  createdAt: string;
  /** Idempotency key to prevent duplicate counting */
  dedupeKey: string;
}

/* ==========================================================================
   DEALER LOCAL (MEMORY-ONLY — NEVER PERSISTED OR TRANSMITTED)
   ========================================================================== */

export interface RawSpreadsheetRow {
  [columnName: string]: string | number | boolean | null | undefined;
}

export interface ColumnMapping {
  orderRef: string;
  productSku: string;
  config: string;
  purchaseDate: string;
  customerName: string;
  customerEmail: string;
  marketingConsent: string;
}

export type MatchStatus =
  | "eligible"
  | "unknown_config"
  | "already_upgraded"
  | "unverified_consent"
  | "duplicate"
  | "ineligible";

export interface LocalOrderRecord {
  rowIndex: number;
  orderRef: string;
  productSku: string;
  config: string;
  purchaseDate: string;
  customerName: string;
  customerEmail: string;
  marketingConsentRaw: string;
  marketingEligible: "yes" | "no" | "unknown";
}

export interface MatchedOrderResult {
  record: LocalOrderRecord;
  status: MatchStatus;
  reason: string;
  selectedForOutreach: boolean;
  renderedSubject: string;
  renderedBody: string;
  renderedSms: string;
  dealerAttributionUrl: string;
}

export interface MatchSummaryCounts {
  totalRows: number;
  eligible: number;
  unknownConfig: number;
  alreadyUpgraded: number;
  unverifiedConsent: number;
  duplicate: number;
  ineligible: number;
}

/**
 * Tiered rollout of a campaign across the dealer network, by quadrant playbook.
 * Company-level only: no customer data.
 */
export interface CampaignRolloutEntry {
  dealerId: string;
  quadrant: DealerQuadrant;
  wave: 1 | 2 | 3;
  commissionRate: number;
}

export interface CampaignRollout {
  campaignId: string;
  launchedAt: string;
  entries: CampaignRolloutEntry[];
}
