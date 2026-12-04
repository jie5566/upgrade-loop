import React, { useMemo, useState } from "react";
import {
  DotMatrixButton,
  HairlineSelect,
  PipeList,
  SolidButton,
  SpecAccordion,
  UnderlineInput,
} from "../components/ui";
import { HardwareIllustration } from "../components/HardwareIllustration";
import {
  buildDealerAttributionUrl,
  computeSalesProjection,
  formatSek,
} from "../engine/localMatcher";
import {
  buildAuditableLlmPayload,
  generateCampaignTemplate,
} from "../engine/templateGenerator";
import { useCloudStore } from "../store/cloudStore";
import { DEMO_DEALER_ID } from "../data/seedData";
import type { CampaignTone } from "../types/domain";

type BrandTab =
  | "overview"
  | "catalog"
  | "campaigns"
  | "dealers"
  | "sales";

interface BrandCloudViewProps {
  onLaunchDealerLocal: (dealerId: string, campaignId: string) => void;
  onPreviewConsumer: (dealerId: string, campaignId: string) => void;
}

export const BrandCloudView: React.FC<BrandCloudViewProps> = ({
  onLaunchDealerLocal,
  onPreviewConsumer,
}) => {
  const {
    products,
    upgrades,
    rules,
    dealers,
    campaigns,
    aggregateReports,
    attributedOrders,
    createCampaign,
    updateCampaignTemplate,
    resetDemoData,
  } = useCloudStore();

  const [activeTab, setActiveTab] = useState<BrandTab>("overview");
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    campaigns[0]?.id ?? "cmp-om5e-stylus20"
  );

  // Campaign creation form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState("OM5E → Stylus 30 Studio Upgrade");
  const [newUpgradeId, setNewUpgradeId] = useState(upgrades[1]?.id ?? upgrades[0].id);
  const [newPriceSek, setNewPriceSek] = useState("3600");
  const [newCommissionPct, setNewCommissionPct] = useState("30");
  const [newTone, setNewTone] = useState<CampaignTone>("Scandinavian Minimalist");
  const [newInstallNote, setNewInstallNote] = useState(
    "2-minute slide-on cartridge upgrade. No tools required."
  );
  const [generatingTemplate, setGeneratingTemplate] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedCampaign = useMemo(
    () => campaigns.find((c) => c.id === selectedCampaignId) ?? campaigns[0],
    [campaigns, selectedCampaignId]
  );

  const selectedUpgrade = useMemo(
    () => upgrades.find((u) => u.id === selectedCampaign.upgradeId) ?? upgrades[0],
    [upgrades, selectedCampaign]
  );

  const selectedRule = useMemo(
    () => rules.find((r) => r.id === selectedCampaign.ruleId) ?? rules[0],
    [rules, selectedCampaign]
  );

  // Aggregate metrics for selected campaign (ONLY from dealer-approved reports)
  const campaignReports = useMemo(
    () => aggregateReports.filter((r) => r.campaignId === selectedCampaign.id),
    [aggregateReports, selectedCampaign.id]
  );

  const campaignOrders = useMemo(
    () => attributedOrders.filter((o) => o.campaignId === selectedCampaign.id),
    [attributedOrders, selectedCampaign.id]
  );

  const approvedEligibleTotal = useMemo(
    () => campaignReports.reduce((acc, r) => acc + r.eligibleCount, 0),
    [campaignReports]
  );

  const reportedSentTotal = useMemo(
    () => campaignReports.reduce((acc, r) => acc + r.reportedSentCount, 0),
    [campaignReports]
  );

  const projection = useMemo(
    () =>
      computeSalesProjection(
        approvedEligibleTotal,
        selectedCampaign.priceSek,
        selectedCampaign.assumedConversionRate,
        selectedCampaign.commissionRate
      ),
    [approvedEligibleTotal, selectedCampaign]
  );

  const confirmedRevenueSek = useMemo(
    () => campaignOrders.reduce((acc, o) => acc + o.amountSek, 0),
    [campaignOrders]
  );

  const confirmedCommissionSek = useMemo(
    () => campaignOrders.reduce((acc, o) => acc + o.commissionSek, 0),
    [campaignOrders]
  );

  const participatingDealerIds = useMemo(
    () => new Set(campaignReports.map((r) => r.dealerId)),
    [campaignReports]
  );

  const handleRegenerateTemplate = async (tone: CampaignTone) => {
    setGeneratingTemplate(true);
    setStatusMessage(null);
    const tpl = await generateCampaignTemplate({
      upgrade: selectedUpgrade,
      rule: selectedRule,
      priceSek: selectedCampaign.priceSek,
      tone,
      installNote: selectedCampaign.installNote,
    });
    updateCampaignTemplate(selectedCampaign.id, tpl);
    setGeneratingTemplate(false);
    setStatusMessage(
      `Template updated (${tpl.tone} · ${tpl.generatedBy}). Zero customer PII included in request.`
    );
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    const upgrade = upgrades.find((u) => u.id === newUpgradeId) ?? upgrades[0];
    const rule = rules.find((r) => r.upgradeId === upgrade.id) ?? rules[0];
    const priceNum = Math.max(100, Number(newPriceSek) || upgrade.priceSek);
    const commRate = Math.min(0.6, Math.max(0.05, (Number(newCommissionPct) || 30) / 100));

    setGeneratingTemplate(true);
    const template = await generateCampaignTemplate({
      upgrade,
      rule,
      priceSek: priceNum,
      tone: newTone,
      installNote: newInstallNote,
    });

    const created = createCampaign({
      title: newTitle.trim() || `${upgrade.name} Upgrade Campaign`,
      upgradeId: upgrade.id,
      ruleId: rule.id,
      priceSek: priceNum,
      commissionRate: commRate,
      assumedConversionRate: 0.1,
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      status: "Active",
      installNote: newInstallNote,
      template,
    });
    setGeneratingTemplate(false);
    setSelectedCampaignId(created.id);
    setShowCreateForm(false);
    setStatusMessage(`Published "${created.title}" — ready for dealer invites.`);
  };

  const llmPayloadPreview = useMemo(
    () =>
      JSON.stringify(
        buildAuditableLlmPayload({
          upgrade: selectedUpgrade,
          rule: selectedRule,
          priceSek: selectedCampaign.priceSek,
          tone: selectedCampaign.template.tone,
          installNote: selectedCampaign.installNote,
        }),
        null,
        2
      ),
    [selectedUpgrade, selectedRule, selectedCampaign]
  );

  return (
    <div>
      {/* Hero Band */}
      <section className="ul-hero-band">
        <div>
          <div className="ul-kicker">
            Upgrade Loop Cloud · Brand Console (Simulated Hackathon Data)
          </div>
          <h1 className="t-h1">Turn sold hardware into your next sale</h1>
          <p style={{ margin: "12px 0 0", maxWidth: 680, color: "var(--color-ink-muted)" }}>
            Publish deterministic compatibility rules and zero-PII message templates to your
            dealer network. Dealers match orders locally offline, keep 100% ownership of their
            customer lists, and earn commission on every attributed upgrade.
          </p>
        </div>

        <div className="ul-actions-row">
          <HairlineSelect
            aria-label="Active campaign selector"
            value={selectedCampaign.id}
            onChange={(e) => setSelectedCampaignId(e.target.value)}
            options={campaigns.map((c) => ({
              label: `${c.title} (${c.status})`,
              value: c.id,
            }))}
          />
          <DotMatrixButton
            onClick={() => onLaunchDealerLocal(DEMO_DEALER_ID, selectedCampaign.id)}
          >
            Open Dealer Local
          </DotMatrixButton>
        </div>
      </section>

      {/* Privacy Boundary Strip */}
      <div className="ul-privacy-strip">
        <div>
          <strong>Data boundary active:</strong> Brand Cloud stores rules, templates,
          dealer-approved aggregate counts, and attributed orders only. Customer names, emails,
          and raw POS rows never enter this console.
        </div>
        <button type="button" className="ul-link-inline" onClick={resetDemoData}>
          Reset demo dataset
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="ul-subnav-bar">
        <PipeList
          activeValue={activeTab}
          onSelect={(v) => setActiveTab(v as BrandTab)}
          items={[
            { label: "Overview", value: "overview" },
            { label: "Products & Upgrades", value: "catalog" },
            { label: "Campaigns & AI Templates", value: "campaigns" },
            { label: "Dealer Network", value: "dealers" },
            { label: "Sales & Commission", value: "sales" },
          ]}
        />
        <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
          {participatingDealerIds.size} of {dealers.length} dealers reporting ·{" "}
          {dealers.length - participatingDealerIds.size} unknown (not zero)
        </span>
      </div>

      {statusMessage ? (
        <div
          className="ul-framed--muted"
          style={{
            marginBottom: "var(--gutter)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            className="ul-link-inline"
            onClick={() => setStatusMessage(null)}
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <>
          <div className="ul-grid-4">
            <div className="ul-plinth">
              <div className="ul-metric-label">Approved eligible matches</div>
              <div className="ul-metric-value">{approvedEligibleTotal}</div>
              <div className="ul-metric-note">
                From {participatingDealerIds.size} participating dealers ({reportedSentTotal}{" "}
                reported sent). Non-participating stores are Unknown.
              </div>
            </div>

            <div className="ul-plinth">
              <div className="ul-metric-label">
                Projected retail ({Math.round(selectedCampaign.assumedConversionRate * 100)}%
                assumption)
              </div>
              <div className="ul-metric-value">
                {formatSek(projection.expectedRetailSek)}
              </div>
              <div className="ul-metric-note">
                Statistical expectation: {projection.expectedOrders} orders. Theoretical 100%
                ceiling: {formatSek(projection.theoreticalMaxSek)} (not a forecast).
              </div>
            </div>

            <div className="ul-plinth">
              <div className="ul-metric-label">Projected dealer commission</div>
              <div className="ul-metric-value">
                {formatSek(projection.expectedCommissionSek)}
              </div>
              <div className="ul-metric-note">
                At {Math.round(selectedCampaign.commissionRate * 100)}% partner rate. Net of
                commission excludes VAT, COGS, shipping & returns.
              </div>
            </div>

            <div className="ul-plinth">
              <div className="ul-metric-label">Confirmed attributed sales</div>
              <div className="ul-metric-value">{formatSek(confirmedRevenueSek)}</div>
              <div className="ul-metric-note">
                {campaignOrders.length} simulated orders ·{" "}
                {formatSek(confirmedCommissionSek)} commission accrued.
              </div>
            </div>
          </div>

          <div className="ul-split-asymmetric">
            <div className="ul-plinth">
              <div className="ul-kicker">Featured active campaign</div>
              <h2 className="t-h2">{selectedCampaign.title}</h2>
              <p style={{ marginTop: 0, color: "var(--color-ink-muted)" }}>
                {selectedUpgrade.shortBenefit}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 12,
                  padding: "16px 0",
                  borderTop: "1px solid var(--color-hairline-muted)",
                  borderBottom: "1px solid var(--color-hairline-muted)",
                  marginBottom: 20,
                }}
              >
                <div>
                  <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                    Upgrade price
                  </div>
                  <div className="t-price" style={{ marginTop: 4 }}>
                    {formatSek(selectedCampaign.priceSek)}
                  </div>
                </div>
                <div>
                  <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                    Dealer commission
                  </div>
                  <div className="t-price" style={{ marginTop: 4 }}>
                    {Math.round(selectedCampaign.commissionRate * 100)}% (
                    {formatSek(
                      selectedCampaign.priceSek * selectedCampaign.commissionRate
                    )}
                    /unit)
                  </div>
                </div>
                <div>
                  <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                    Stock available
                  </div>
                  <div className="t-price" style={{ marginTop: 4 }}>
                    {selectedUpgrade.stockCount} units
                  </div>
                </div>
              </div>

              <div className="ul-actions-row">
                <SolidButton
                  onClick={() =>
                    onLaunchDealerLocal(DEMO_DEALER_ID, selectedCampaign.id)
                  }
                >
                  Run Stockholm dealer demo
                </SolidButton>
                <DotMatrixButton
                  onClick={() =>
                    onPreviewConsumer(DEMO_DEALER_ID, selectedCampaign.id)
                  }
                >
                  Consumer landing
                </DotMatrixButton>
              </div>
            </div>

            <div
              className="ul-plinth"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
              }}
            >
              <div className="ul-kicker">Deterministic Compatibility Rule</div>
              <HardwareIllustration artwork={selectedUpgrade.artwork} size={200} />
              <div style={{ textAlign: "left", width: "100%" }}>
                <div className="t-caption" style={{ marginBottom: 6 }}>
                  <strong>Compatible SKUs:</strong>{" "}
                  {selectedRule.eligibleProductSkus.join(" | ")}
                </div>
                <div className="t-caption" style={{ marginBottom: 6 }}>
                  <strong>Required config:</strong>{" "}
                  {selectedRule.requiredConfigTokens.length
                    ? selectedRule.requiredConfigTokens.join(" | ")
                    : "Any known config"}
                </div>
                <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                  {selectedRule.explanation}
                </div>
              </div>
            </div>
          </div>

          {/* Participating Dealers Snapshot */}
          <div className="ul-framed--muted">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <h3 className="t-h3" style={{ margin: 0 }}>
                Dealer participation snapshot
              </h3>
              <button
                type="button"
                className="ul-link-inline"
                onClick={() => setActiveTab("dealers")}
              >
                View all {dealers.length} dealers
              </button>
            </div>
            <div className="ul-table-wrap">
              <table className="ul-table">
                <thead>
                  <tr>
                    <th>Dealer</th>
                    <th>City</th>
                    <th>Approved eligible</th>
                    <th>Unknown config</th>
                    <th>Attributed orders</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {dealers.slice(0, 6).map((dealer) => {
                    const rep = campaignReports.find((r) => r.dealerId === dealer.id);
                    const ordCount = campaignOrders.filter(
                      (o) => o.dealerId === dealer.id
                    ).length;
                    return (
                      <tr key={dealer.id}>
                        <td>
                          <strong>{dealer.name}</strong>
                        </td>
                        <td>
                          {dealer.city}, {dealer.country}
                        </td>
                        <td>
                          {rep ? (
                            <span className="ul-tag ul-tag--solid">
                              {rep.eligibleCount} eligible
                            </span>
                          ) : (
                            <span className="ul-tag ul-tag--muted">Unknown</span>
                          )}
                        </td>
                        <td>{rep ? rep.unknownConfigCount : "—"}</td>
                        <td>{ordCount}</td>
                        <td>
                          <button
                            type="button"
                            className="ul-link-inline"
                            onClick={() =>
                              onLaunchDealerLocal(dealer.id, selectedCampaign.id)
                            }
                          >
                            Open local tool
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: PRODUCTS & UPGRADES */}
      {activeTab === "catalog" && (
        <>
          <h2 className="t-h2">Modular upgrade modules</h2>
          <div className="t-plinth-grid" style={{ marginBottom: 40 }}>
            {upgrades.map((upg) => {
              const matchingRule = rules.find((r) => r.upgradeId === upg.id);
              return (
                <article key={upg.id} className="t-plinth-card">
                  <div className="t-plinth-card__top">
                    <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                      {upg.sku} · {upg.stockCount} in stock
                    </span>
                  </div>
                  <div className="t-plinth-card__stage" style={{ padding: 20 }}>
                    <HardwareIllustration artwork={upg.artwork} size={180} />
                  </div>
                  <div className="t-plinth-card__info" style={{ flexDirection: "column", alignItems: "stretch" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: 12,
                      }}
                    >
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: 16 }}>
                        {upg.name}
                      </strong>
                      <span className="t-price">{formatSek(upg.priceSek)}</span>
                    </div>
                    <p className="t-caption" style={{ margin: "6px 0 8px", lineHeight: 1.5, color: "var(--color-ink-muted)" }}>
                      {upg.shortBenefit}
                    </p>
                    <div className="t-caption">
                      Fits:{" "}
                      <strong>
                        {matchingRule?.eligibleProductSkus.join(" | ") ?? "All"}
                      </strong>{" "}
                      · {upg.installationMinutes} min install
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <h2 className="t-h2">Installed base hardware catalog</h2>
          <div className="t-plinth-grid">
            {products.map((prod) => (
              <article key={prod.id} className="t-plinth-card">
                <div className="t-plinth-card__top">
                  <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                    {prod.sku} · Default {prod.defaultConfig}
                  </span>
                </div>
                <div className="t-plinth-card__stage" style={{ padding: 20 }}>
                  <HardwareIllustration
                    artwork={prod.artwork}
                    size={170}
                    accentRed={prod.finishes.includes("Red")}
                  />
                </div>
                <div className="t-plinth-card__info">
                  <div className="t-plinth-card__meta">
                    <span className="t-caption">
                      <strong>{prod.name}</strong>
                    </span>
                    <span className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                      {formatSek(prod.basePriceSek)} · {prod.finishes.join(" | ")}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* TAB 3: CAMPAIGNS & AI TEMPLATES */}
      {activeTab === "campaigns" && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <h2 className="t-h2" style={{ margin: 0 }}>
              Campaigns & zero-PII template studio
            </h2>
            <SolidButton onClick={() => setShowCreateForm((v) => !v)}>
              {showCreateForm ? "Cancel" : "Create campaign"}
            </SolidButton>
          </div>

          {showCreateForm && (
            <form
              onSubmit={handleCreateCampaign}
              className="ul-framed"
              style={{ marginBottom: 24 }}
            >
              <h3 className="t-h3">Publish new modular upgrade campaign</h3>
              <div className="ul-grid-2">
                <div className="ul-field">
                  <label className="ul-field__label">Campaign title</label>
                  <UnderlineInput
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="ul-field">
                  <label className="ul-field__label">Upgrade module</label>
                  <HairlineSelect
                    value={newUpgradeId}
                    onChange={(e) => {
                      const upg = upgrades.find((u) => u.id === e.target.value);
                      setNewUpgradeId(e.target.value);
                      if (upg) setNewPriceSek(String(upg.priceSek));
                    }}
                    options={upgrades.map((u) => ({
                      label: `${u.name} (${formatSek(u.priceSek)})`,
                      value: u.id,
                    }))}
                  />
                </div>
                <div className="ul-field">
                  <label className="ul-field__label">Campaign price (SEK)</label>
                  <UnderlineInput
                    type="number"
                    value={newPriceSek}
                    onChange={(e) => setNewPriceSek(e.target.value)}
                    required
                  />
                </div>
                <div className="ul-field">
                  <label className="ul-field__label">Dealer commission (%)</label>
                  <UnderlineInput
                    type="number"
                    value={newCommissionPct}
                    onChange={(e) => setNewCommissionPct(e.target.value)}
                    required
                  />
                </div>
                <div className="ul-field">
                  <label className="ul-field__label">Brand tone (for AI template)</label>
                  <HairlineSelect
                    value={newTone}
                    onChange={(e) => setNewTone(e.target.value as CampaignTone)}
                    options={[
                      { label: "Scandinavian Minimalist", value: "Scandinavian Minimalist" },
                      { label: "Audiophile Specialist", value: "Audiophile Specialist" },
                      { label: "Warm Concierge", value: "Warm Concierge" },
                    ]}
                  />
                </div>
                <div className="ul-field">
                  <label className="ul-field__label">Installation note</label>
                  <UnderlineInput
                    value={newInstallNote}
                    onChange={(e) => setNewInstallNote(e.target.value)}
                  />
                </div>
              </div>
              <SolidButton type="submit" variant="key" disabled={generatingTemplate}>
                {generatingTemplate ? "Generating template..." : "Publish campaign"}
              </SolidButton>
            </form>
          )}

          <div className="ul-split-asymmetric">
            <div className="ul-plinth">
              <div className="ul-kicker">
                AI-assisted template · {selectedCampaign.template.generatedBy}
              </div>
              <h3 className="t-h3">{selectedCampaign.title}</h3>

              <div style={{ marginBottom: 16 }}>
                <div className="ul-field__label" style={{ marginBottom: 8 }}>
                  Regenerate template tone (sends public SKU + placeholders only)
                </div>
                <div className="ul-actions-row">
                  {(
                    [
                      "Scandinavian Minimalist",
                      "Audiophile Specialist",
                      "Warm Concierge",
                    ] as CampaignTone[]
                  ).map((tone) => (
                    <DotMatrixButton
                      key={tone}
                      disabled={generatingTemplate}
                      onClick={() => handleRegenerateTemplate(tone)}
                    >
                      {tone}
                    </DotMatrixButton>
                  ))}
                </div>
              </div>

              <div className="ul-field">
                <label className="ul-field__label">Email subject template</label>
                <div className="ul-framed--muted" style={{ padding: 12 }}>
                  {selectedCampaign.template.subject}
                </div>
              </div>

              <div className="ul-field">
                <label className="ul-field__label">Email body template</label>
                <pre className="ul-code-block">{selectedCampaign.template.body}</pre>
              </div>

              <div className="ul-field" style={{ marginBottom: 0 }}>
                <label className="ul-field__label">SMS / Direct message template</label>
                <pre className="ul-code-block">{selectedCampaign.template.smsBody}</pre>
              </div>
            </div>

            <div>
              <div className="ul-framed" style={{ marginBottom: "var(--gutter)" }}>
                <div className="ul-kicker">Dealer invitation link</div>
                <h3 className="t-h3">Zero-install handoff</h3>
                <p style={{ marginTop: 0, color: "var(--color-ink-muted)" }}>
                  Dealers receive a campaign email showing per-unit commission (
                  <strong>
                    {formatSek(
                      selectedCampaign.priceSek * selectedCampaign.commissionRate
                    )}
                  </strong>
                  ) and a direct link to open the browser-based local matcher.
                </p>
                <div className="ul-code-block" style={{ marginBottom: 16 }}>
                  {buildDealerAttributionUrl(DEMO_DEALER_ID, selectedCampaign.id)}
                </div>
                <div className="ul-actions-row">
                  <SolidButton
                    onClick={() =>
                      onLaunchDealerLocal(DEMO_DEALER_ID, selectedCampaign.id)
                    }
                  >
                    Open as Reference Audio
                  </SolidButton>
                  <DotMatrixButton
                    onClick={() =>
                      onPreviewConsumer(DEMO_DEALER_ID, selectedCampaign.id)
                    }
                  >
                    Preview consumer page
                  </DotMatrixButton>
                </div>
              </div>

              <SpecAccordion title="INSPECT LLM PAYLOAD (ZERO PII VERIFICATION)">
                <p style={{ marginTop: 0, color: "var(--color-ink-muted)" }}>
                  Exact payload eligible for LLM template generation. Contains zero customer
                  names, emails, or order IDs:
                </p>
                <pre className="ul-code-block">{llmPayloadPreview}</pre>
              </SpecAccordion>
            </div>
          </div>
        </>
      )}

      {/* TAB 4: DEALER NETWORK */}
      {activeTab === "dealers" && (
        <div className="ul-framed--muted">
          <div style={{ marginBottom: 16 }}>
            <h2 className="t-h2" style={{ marginBottom: 6 }}>
              Authorized dealer network ({dealers.length} stores)
            </h2>
            <p style={{ margin: 0, color: "var(--color-ink-muted)" }}>
              Eligible customer counts appear only after a dealer explicitly previews and
              approves an anonymized aggregate summary. Non-participating stores are shown as{" "}
              <strong>Unknown</strong> rather than 0.
            </p>
          </div>
          <div className="ul-table-wrap">
            <table className="ul-table">
              <thead>
                <tr>
                  <th>Dealer</th>
                  <th>Location</th>
                  <th>Tier</th>
                  <th>Commission</th>
                  <th>Approved eligible</th>
                  <th>Reported sent</th>
                  <th>Attributed orders</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dealers.map((dealer) => {
                  const rep = campaignReports.find((r) => r.dealerId === dealer.id);
                  const dOrders = campaignOrders.filter((o) => o.dealerId === dealer.id);
                  return (
                    <tr key={dealer.id}>
                      <td>
                        <strong>{dealer.name}</strong>
                      </td>
                      <td>
                        {dealer.city}, {dealer.country}
                      </td>
                      <td>{dealer.tier}</td>
                      <td>{Math.round(dealer.commissionRate * 100)}%</td>
                      <td>
                        {rep ? (
                          <span className="ul-tag ul-tag--solid">
                            {rep.eligibleCount}
                          </span>
                        ) : (
                          <span className="ul-tag ul-tag--muted">Unknown</span>
                        )}
                      </td>
                      <td>{rep ? rep.reportedSentCount : "Unknown"}</td>
                      <td>{dOrders.length}</td>
                      <td>
                        <div className="ul-actions-row">
                          <button
                            type="button"
                            className="ul-link-inline"
                            onClick={() =>
                              onLaunchDealerLocal(dealer.id, selectedCampaign.id)
                            }
                          >
                            Local tool
                          </button>
                          <button
                            type="button"
                            className="ul-link-inline"
                            onClick={() =>
                              onPreviewConsumer(dealer.id, selectedCampaign.id)
                            }
                          >
                            Consumer link
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: SALES & COMMISSION */}
      {activeTab === "sales" && (
        <>
          <div className="ul-grid-3">
            <div className="ul-plinth">
              <div className="ul-metric-label">Attributed retail revenue</div>
              <div className="ul-metric-value">{formatSek(confirmedRevenueSek)}</div>
              <div className="ul-metric-note">
                Across {campaignOrders.length} confirmed simulated orders
              </div>
            </div>
            <div className="ul-plinth">
              <div className="ul-metric-label">Dealer commission accrued</div>
              <div className="ul-metric-value">{formatSek(confirmedCommissionSek)}</div>
              <div className="ul-metric-note">
                Attributed via non-PII dealer + campaign token
              </div>
            </div>
            <div className="ul-plinth">
              <div className="ul-metric-label">Residual retail after commission</div>
              <div className="ul-metric-value">
                {formatSek(confirmedRevenueSek - confirmedCommissionSek)}
              </div>
              <div className="ul-metric-note">
                Not net profit — excludes VAT, COGS, shipping, returns & operations
              </div>
            </div>
          </div>

          <div className="ul-framed--muted">
            <h3 className="t-h3">Attributed order ledger (simulated)</h3>
            <div className="ul-table-wrap">
              <table className="ul-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Dealer</th>
                    <th>Fulfillment channel</th>
                    <th>Order amount</th>
                    <th>Commission</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {campaignOrders.map((order) => {
                    const dealer = dealers.find((d) => d.id === order.dealerId);
                    return (
                      <tr key={order.id}>
                        <td>
                          <strong>{order.orderNumber}</strong>
                        </td>
                        <td>{dealer?.name ?? order.dealerId}</td>
                        <td>{order.fulfillmentChannel}</td>
                        <td>{formatSek(order.amountSek)}</td>
                        <td>
                          <strong>{formatSek(order.commissionSek)}</strong>
                        </td>
                        <td>
                          <span className="ul-tag ul-tag--solid">{order.status}</span>
                        </td>
                        <td className="t-caption">
                          {new Date(order.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
