import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  SEED_AGGREGATE_REPORTS,
  SEED_ATTRIBUTED_ORDERS,
  SEED_CAMPAIGNS,
  SEED_DEALERS,
  SEED_PROSPECTS,
  SEED_PRODUCTS,
  SEED_RULES,
  SEED_UPGRADES,
} from "../data/seedData";
import type {
  AggregateReport,
  AttributedOrder,
  Campaign,
  CampaignRollout,
  CompatibilityRule,
  Dealer,
  MessageTemplate,
  Product,
  Upgrade,
} from "../types/domain";

/**
 * Simulated Brand Cloud Store.
 *
 * Persists ONLY non-PII cloud business data (campaigns, dealer-approved aggregate counts,
 * and simulated attributed orders) so the Brand Cloud and Consumer Landing views stay
 * synchronized across reloads during the Hackathon demo.
 *
 * Raw customer order rows from Dealer Local are NEVER stored here.
 */

const CLOUD_STORAGE_KEY = "upgrade_loop_cloud_v3";

interface PersistedCloudState {
  campaigns: Campaign[];
  aggregateReports: AggregateReport[];
  attributedOrders: AttributedOrder[];
  rollouts: CampaignRollout[];
}

function loadInitialCloudState(): PersistedCloudState {
  if (typeof window === "undefined") {
    return {
      campaigns: SEED_CAMPAIGNS,
      aggregateReports: SEED_AGGREGATE_REPORTS,
      attributedOrders: SEED_ATTRIBUTED_ORDERS,
      rollouts: [],
    };
  }
  try {
    const raw = window.localStorage.getItem(CLOUD_STORAGE_KEY);
    if (!raw) {
      return {
        campaigns: SEED_CAMPAIGNS,
        aggregateReports: SEED_AGGREGATE_REPORTS,
        attributedOrders: SEED_ATTRIBUTED_ORDERS,
        rollouts: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCloudState>;
    return {
      campaigns: parsed.campaigns?.length ? parsed.campaigns : SEED_CAMPAIGNS,
      aggregateReports: parsed.aggregateReports ?? SEED_AGGREGATE_REPORTS,
      attributedOrders: parsed.attributedOrders ?? SEED_ATTRIBUTED_ORDERS,
      rollouts: parsed.rollouts ?? [],
    };
  } catch {
    return {
      campaigns: SEED_CAMPAIGNS,
      aggregateReports: SEED_AGGREGATE_REPORTS,
      attributedOrders: SEED_ATTRIBUTED_ORDERS,
      rollouts: [],
    };
  }
}

export interface CloudContextValue {
  products: Product[];
  upgrades: Upgrade[];
  rules: CompatibilityRule[];
  dealers: Dealer[];
  /** Swedish hi-fi specialists found in Vainu that are not stockists yet */
  prospects: Dealer[];
  campaigns: Campaign[];
  aggregateReports: AggregateReport[];
  attributedOrders: AttributedOrder[];
  createCampaign: (campaign: Omit<Campaign, "id" | "isDemoSimulated">) => Campaign;
  updateCampaignTemplate: (campaignId: string, template: MessageTemplate) => void;
  submitApprovedAggregateReport: (
    report: Omit<AggregateReport, "id" | "approvedAt">
  ) => AggregateReport;
  recordSimulatedOrder: (params: {
    dealerId: string;
    campaignId: string;
    fulfillmentChannel: AttributedOrder["fulfillmentChannel"];
    dedupeKey: string;
  }) => { order: AttributedOrder; isDuplicate: boolean };
  rollouts: CampaignRollout[];
  /** Launch (or relaunch) a campaign across stockists, wave and commission by quadrant */
  launchTieredRollout: (rollout: Omit<CampaignRollout, "launchedAt">) => CampaignRollout;
  resetDemoData: () => void;
}

const CloudContext = createContext<CloudContextValue | null>(null);

export const CloudProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<PersistedCloudState>(loadInitialCloudState);

  useEffect(() => {
    try {
      window.localStorage.setItem(CLOUD_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const value = useMemo<CloudContextValue>(
    () => ({
      products: SEED_PRODUCTS,
      upgrades: SEED_UPGRADES,
      rules: SEED_RULES,
      dealers: SEED_DEALERS,
      prospects: SEED_PROSPECTS,
      campaigns: state.campaigns,
      aggregateReports: state.aggregateReports,
      attributedOrders: state.attributedOrders,
      rollouts: state.rollouts,

      launchTieredRollout: (input) => {
        const created: CampaignRollout = { ...input, launchedAt: new Date().toISOString() };
        setState((prev) => ({
          ...prev,
          rollouts: [created, ...prev.rollouts.filter((r) => r.campaignId !== input.campaignId)],
        }));
        return created;
      },

      createCampaign: (input) => {
        const created: Campaign = {
          ...input,
          id: `cmp-${Date.now().toString(36)}`,
          isDemoSimulated: true,
        };
        setState((prev) => ({
          ...prev,
          campaigns: [created, ...prev.campaigns],
        }));
        return created;
      },

      updateCampaignTemplate: (campaignId, template) => {
        setState((prev) => ({
          ...prev,
          campaigns: prev.campaigns.map((c) =>
            c.id === campaignId ? { ...c, template } : c
          ),
        }));
      },

      submitApprovedAggregateReport: (input) => {
        const created: AggregateReport = {
          ...input,
          id: `agg-${Date.now().toString(36)}`,
          approvedAt: new Date().toISOString(),
        };
        setState((prev) => {
          // Replace prior report from same dealer+campaign so re-submission updates cleanly
          const filtered = prev.aggregateReports.filter(
            (r) =>
              !(
                r.dealerId === input.dealerId &&
                r.campaignId === input.campaignId
              )
          );
          return {
            ...prev,
            aggregateReports: [created, ...filtered],
          };
        });
        return created;
      },

      recordSimulatedOrder: ({
        dealerId,
        campaignId,
        fulfillmentChannel,
        dedupeKey,
      }) => {
        const existing = state.attributedOrders.find(
          (o) => o.dedupeKey === dedupeKey
        );
        if (existing) {
          return { order: existing, isDuplicate: true };
        }

        const campaign =
          state.campaigns.find((c) => c.id === campaignId) ?? state.campaigns[0];
        const dealer = SEED_DEALERS.find((d) => d.id === dealerId);
        const rate = dealer?.commissionRate ?? campaign.commissionRate;
        const amountSek = campaign.priceSek;
        const commissionSek = Math.round(amountSek * rate);

        const order: AttributedOrder = {
          id: `ord-${Date.now().toString(36)}`,
          orderNumber: `UL-2026-${1050 + state.attributedOrders.length}`,
          dealerId,
          campaignId,
          upgradeId: campaign.upgradeId,
          amountSek,
          commissionSek,
          fulfillmentChannel,
          status: "Confirmed",
          createdAt: new Date().toISOString(),
          dedupeKey,
        };

        setState((prev) => ({
          ...prev,
          attributedOrders: [order, ...prev.attributedOrders],
        }));

        return { order, isDuplicate: false };
      },

      resetDemoData: () => {
        const fresh: PersistedCloudState = {
          campaigns: SEED_CAMPAIGNS,
          aggregateReports: SEED_AGGREGATE_REPORTS,
          attributedOrders: SEED_ATTRIBUTED_ORDERS,
          rollouts: [],
        };
        setState(fresh);
        try {
          window.localStorage.setItem(CLOUD_STORAGE_KEY, JSON.stringify(fresh));
        } catch {
          // ignore
        }
      },
    }),
    [state]
  );

  return React.createElement(CloudContext.Provider, { value }, children);
};

export function useCloudStore(): CloudContextValue {
  const ctx = useContext(CloudContext);
  if (!ctx) {
    throw new Error("useCloudStore must be used inside CloudProvider");
  }
  return ctx;
}
