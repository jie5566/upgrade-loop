import React, { useMemo, useState } from "react";
import {
  DotMatrixButton,
  PipeList,
  SolidButton,
  SpecAccordion,
} from "../components/ui";
import { HardwareIllustration } from "../components/HardwareIllustration";
import { formatSek } from "../engine/localMatcher";
import { useCloudStore } from "../store/cloudStore";
import type { AttributedOrder } from "../types/domain";

interface ConsumerLandingViewProps {
  dealerId: string;
  campaignId: string;
  onViewBrandSales: () => void;
  onBackToDealer: () => void;
}

export const ConsumerLandingView: React.FC<ConsumerLandingViewProps> = ({
  dealerId,
  campaignId,
  onViewBrandSales,
  onBackToDealer,
}) => {
  const { dealers, campaigns, upgrades, rules, recordSimulatedOrder } =
    useCloudStore();

  const dealer = useMemo(
    () => dealers.find((d) => d.id === dealerId) ?? dealers[0],
    [dealers, dealerId]
  );

  const campaign = useMemo(
    () => campaigns.find((c) => c.id === campaignId) ?? campaigns[0],
    [campaigns, campaignId]
  );

  const upgrade = useMemo(
    () => upgrades.find((u) => u.id === campaign.upgradeId) ?? upgrades[0],
    [upgrades, campaign]
  );

  const rule = useMemo(
    () => rules.find((r) => r.id === campaign.ruleId) ?? rules[0],
    [rules, campaign]
  );

  const [selectedFinish, setSelectedFinish] = useState("Black");
  const [fulfillmentChannel, setFulfillmentChannel] = useState<
    AttributedOrder["fulfillmentChannel"]
  >("Dealer Webshop");
  const [sessionDedupeKey, setSessionDedupeKey] = useState(
    () => `demo-${Date.now().toString(36)}`
  );
  const [confirmedOrder, setConfirmedOrder] = useState<AttributedOrder | null>(
    null
  );
  const [duplicateBlocked, setDuplicateBlocked] = useState(false);

  const handleSimulatePurchase = () => {
    const result = recordSimulatedOrder({
      dealerId: dealer.id,
      campaignId: campaign.id,
      fulfillmentChannel,
      dedupeKey: sessionDedupeKey,
    });
    setConfirmedOrder(result.order);
    setDuplicateBlocked(result.isDuplicate);
  };

  const handleStartNewSimulatedOrder = () => {
    setSessionDedupeKey(`demo-${Date.now().toString(36)}`);
    setConfirmedOrder(null);
    setDuplicateBlocked(false);
  };

  return (
    <div className="ul-main--narrow" style={{ margin: "0 auto" }}>
      {/* Breadcrumb & Dealer Attribution Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          paddingBottom: 16,
          marginBottom: 24,
          borderBottom: "1px solid var(--color-hairline-muted)",
        }}
      >
        <PipeList
          items={[
            { label: "Modular Upgrades", value: "upgrades" },
            { label: upgrade.name, value: upgrade.id },
          ]}
          activeValue={upgrade.id}
        />
        <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
          Recommended by <strong>{dealer.name}</strong> ({dealer.city}) · Zero PII in URL
        </span>
      </div>

      {/* 2-Column PDP Split */}
      <div className="ul-grid-2" style={{ alignItems: "start" }}>
        {/* Left Plinth: Hardware Schematic */}
        <div
          className="ul-plinth"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 400,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
              {upgrade.sku}
            </span>
            <span className="t-caption">4.9 ★★★★★</span>
          </div>

          <HardwareIllustration
            artwork={upgrade.artwork}
            size={240}
            accentRed={selectedFinish === "Red"}
          />

          <div
            className="t-caption"
            style={{
              marginTop: 28,
              color: "var(--color-ink-muted)",
              letterSpacing: "0.2em",
            }}
          >
            &lt; • · · &gt;
          </div>
        </div>

        {/* Right Panel: Upgrade Offer & Simulated Checkout */}
        <div style={{ padding: "8px 0" }}>
          <div className="ul-kicker">
            Verified Partner Upgrade · {dealer.name}
          </div>
          <h1 className="t-h1" style={{ fontSize: 30, marginBottom: 12 }}>
            {upgrade.name}
          </h1>
          <div className="t-price" style={{ marginBottom: 20 }}>
            {formatSek(campaign.priceSek)}
          </div>

          <p style={{ margin: "0 0 20px", color: "var(--color-ink)" }}>
            {upgrade.shortBenefit}
          </p>

          <div
            className="ul-plinth ul-plinth--tight"
            style={{ marginBottom: 20 }}
          >
            <div className="t-caption" style={{ marginBottom: 6 }}>
              <strong>Compatibility confirmed for:</strong>{" "}
              {rule.eligibleProductSkus.join(" | ")}
              {rule.requiredConfigTokens.length
                ? ` (${rule.requiredConfigTokens.join(" / ")})`
                : ""}
            </div>
            <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
              {campaign.installNote}
            </div>
          </div>

          {/* Finish / Edition Selector (PipeList per AGENTS.md) */}
          <div style={{ marginBottom: 20 }}>
            <div className="ul-field__label" style={{ marginBottom: 6 }}>
              Packaging / Edition
            </div>
            <PipeList
              activeValue={selectedFinish}
              onSelect={setSelectedFinish}
              items={[
                { label: "Black", value: "Black" },
                { label: "White", value: "White" },
                { label: "Red", value: "Red" },
              ]}
            />
          </div>

          {/* Fulfillment Channel Choice */}
          <div style={{ marginBottom: 24 }}>
            <div className="ul-field__label" style={{ marginBottom: 6 }}>
              Fulfillment preference (Dealer attribution preserved)
            </div>
            <PipeList
              activeValue={fulfillmentChannel}
              onSelect={(v) =>
                setFulfillmentChannel(v as AttributedOrder["fulfillmentChannel"])
              }
              items={[
                { label: `Order via ${dealer.name}`, value: "Dealer Webshop" },
                {
                  label: "Brand Fulfilled (Dealer Attributed)",
                  value: "Brand Fulfilled (Dealer Attributed)",
                },
              ]}
            />
          </div>

          {!confirmedOrder ? (
            <SolidButton fullWidth variant="key" onClick={handleSimulatePurchase}>
              Simulate purchase — {formatSek(campaign.priceSek)}
            </SolidButton>
          ) : (
            <div className="ul-framed" style={{ marginBottom: 16 }}>
              <div className="ul-kicker">Simulated Order Confirmed</div>
              <h3 className="t-h3" style={{ marginBottom: 10 }}>
                Order {confirmedOrder.orderNumber}
              </h3>
              <div className="t-caption" style={{ lineHeight: 1.7 }}>
                <div>
                  <strong>Attributed Dealer:</strong> {dealer.name} ({dealer.city})
                </div>
                <div>
                  <strong>Fulfillment:</strong> {confirmedOrder.fulfillmentChannel}
                </div>
                <div>
                  <strong>Order Amount:</strong>{" "}
                  {formatSek(confirmedOrder.amountSek)}
                </div>
                <div>
                  <strong>Dealer Commission Accrued:</strong>{" "}
                  {formatSek(confirmedOrder.commissionSek)} (
                  {Math.round(dealer.commissionRate * 100)}%)
                </div>
              </div>
              {duplicateBlocked ? (
                <div
                  className="t-caption"
                  style={{ marginTop: 10, color: "var(--color-ink-muted)" }}
                >
                  Idempotency check: duplicate order submission prevented.
                </div>
              ) : null}

              <div className="ul-actions-row" style={{ marginTop: 16 }}>
                <SolidButton onClick={onViewBrandSales}>
                  Demo: see it in Speaker Company's view
                </SolidButton>
                <DotMatrixButton onClick={handleSimulatePurchase}>
                  Test duplicate guard
                </DotMatrixButton>
                <button
                  type="button"
                  className="ul-link-inline"
                  onClick={handleStartNewSimulatedOrder}
                >
                  New test order
                </button>
              </div>
            </div>
          )}

          <div style={{ marginTop: 18 }}>
            <PipeList
              items={[
                {
                  label: `${upgrade.installationMinutes}-Min Install`,
                  value: "install",
                },
                { label: "Zero Tools Needed", value: "tools" },
                { label: "2-Year Warranty", value: "warranty" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Technical Accordions */}
      <div style={{ marginTop: 32 }}>
        <SpecAccordion title="INSTALLATION GUIDE" defaultOpen>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            {upgrade.installationSteps.map((step, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                {step}
              </li>
            ))}
          </ol>
        </SpecAccordion>

        <SpecAccordion title="TECHNICAL SPECIFICATIONS">
          <p style={{ margin: 0 }}>{upgrade.technicalSummary}</p>
        </SpecAccordion>

        <SpecAccordion title="DEALER ATTRIBUTION & PRIVACY">
          <p style={{ margin: 0, color: "var(--color-ink-muted)" }}>
            This upgrade link carries only a partner identifier (
            <code>dealer={dealer.id}</code>) and campaign ID (
            <code>campaign={campaign.id}</code>). No customer name, email, or
            serial number is embedded in the URL. Whether fulfilled by{" "}
            {dealer.name} or Speaker Company, credit and commission remain with your
            dealer and Speaker Company does not bypass the dealer for future
            marketing.
          </p>
        </SpecAccordion>
      </div>

      <div style={{ marginTop: 28 }}>
        <button type="button" className="ul-link-inline" onClick={onBackToDealer}>
          Demo: back to the store's view
        </button>
      </div>
    </div>
  );
};
