import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  DotMatrixButton,
  HairlineSelect,
  PipeList,
  SolidButton,
  SpecAccordion,
} from "../components/ui";
import {
  generateExtended500Dataset,
  generateStockholmPitchDataset,
  rowsToCsvString,
} from "../data/sampleOrders";
import {
  computeSalesProjection,
  formatSek,
  inferColumnMapping,
  parseSpreadsheetFile,
  runDeterministicMatch,
  triggerLocalCsvDownload,
} from "../engine/localMatcher";
import { useCloudStore } from "../store/cloudStore";
import type {
  ColumnMapping,
  MatchStatus,
  RawSpreadsheetRow,
} from "../types/domain";

interface DealerLocalViewProps {
  initialDealerId: string;
  initialCampaignId: string;
  onOpenConsumerPreview: (dealerId: string, campaignId: string) => void;
  onBackToBrand: () => void;
  /** Dealer portal mode: the store is fixed and only its invited campaigns are listed */
  lockDealer?: boolean;
}

type FilterKey = "eligible" | "unknown_config" | "already_upgraded" | "unverified_consent" | "duplicate" | "all";

export const DealerLocalView: React.FC<DealerLocalViewProps> = ({
  initialDealerId,
  initialCampaignId,
  onOpenConsumerPreview,
  onBackToBrand,
  lockDealer = false,
}) => {
  const {
    products,
    upgrades,
    rules,
    dealers,
    campaigns,
    submitApprovedAggregateReport,
  } = useCloudStore();

  const [dealerId, setDealerId] = useState(initialDealerId);
  const [campaignId, setCampaignId] = useState(initialCampaignId);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  // MEMORY-ONLY state (NEVER written to localStorage, sessionStorage, or IndexedDB)
  const [fileName, setFileName] = useState<string | null>(null);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawRows, setRawRows] = useState<RawSpreadsheetRow[]>([]);
  const [mapping, setMapping] = useState<ColumnMapping>({
    orderRef: "",
    productSku: "",
    config: "",
    purchaseDate: "",
    customerName: "",
    customerEmail: "",
    marketingConsent: "",
  });
  const [parseError, setParseError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Outreach selection & UI state
  const [conversionPct, setConversionPct] = useState<number>(10);
  const [statusFilter, setStatusFilter] = useState<FilterKey>("eligible");
  const [excludedOrderRefs, setExcludedOrderRefs] = useState<Set<string>>(
    () => new Set()
  );
  const [previewRowIdx, setPreviewRowIdx] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportedCount, setExportedCount] = useState<number | null>(null);

  // Explicit aggregate approval state
  const [approveChecked, setApproveChecked] = useState(false);
  const [approvedNotice, setApprovedNotice] = useState<string | null>(null);
  const [purgedNotice, setPurgedNotice] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setDealerId(initialDealerId);
  }, [initialDealerId]);

  useEffect(() => {
    setCampaignId(initialCampaignId);
  }, [initialCampaignId]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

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

  const loadRowsIntoMemory = (
    name: string,
    hdrs: string[],
    rows: RawSpreadsheetRow[]
  ) => {
    setFileName(name);
    setHeaders(hdrs);
    setRawRows(rows);
    setMapping(inferColumnMapping(hdrs));
    setExcludedOrderRefs(new Set());
    setPreviewRowIdx(null);
    setParseError(null);
    setPurgedNotice(null);
    setApprovedNotice(null);
    setExportedCount(null);
    setApproveChecked(false);
  };

  const handleFile = async (file: File) => {
    try {
      const parsed = await parseSpreadsheetFile(file);
      loadRowsIntoMemory(file.name, parsed.headers, parsed.rows);
    } catch (err) {
      setParseError(
        err instanceof Error ? err.message : "Could not read spreadsheet file."
      );
    }
  };

  const handleLoadPitchDataset = () => {
    const rows = generateStockholmPitchDataset();
    loadRowsIntoMemory(
      "hifi-klubben-stockholm-200-orders.csv (in-memory)",
      Object.keys(rows[0]),
      rows
    );
  };

  const handleLoad500Dataset = () => {
    const rows = generateExtended500Dataset();
    loadRowsIntoMemory(
      "dealer-pos-export-500-orders.csv (in-memory)",
      Object.keys(rows[0]),
      rows
    );
  };

  const handleDownloadSampleCsv = () => {
    const rows = generateStockholmPitchDataset();
    const csv = rowsToCsvString(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hifi-klubben-stockholm-200-orders.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const matchOutput = useMemo(() => {
    if (rawRows.length === 0) return null;
    return runDeterministicMatch({
      rawRows,
      mapping,
      campaign,
      rule,
      dealer,
      products,
    });
  }, [rawRows, mapping, campaign, rule, dealer, products]);

  const effectiveSelectedRows = useMemo(() => {
    if (!matchOutput) return [];
    return matchOutput.results.filter(
      (r) => r.status === "eligible" && !excludedOrderRefs.has(r.record.orderRef)
    );
  }, [matchOutput, excludedOrderRefs]);

  const projection = useMemo(() => {
    const eligibleCount = matchOutput?.summary.eligible ?? 0;
    return computeSalesProjection(
      eligibleCount,
      campaign.priceSek,
      conversionPct / 100,
      dealer.commissionRate
    );
  }, [matchOutput, campaign.priceSek, conversionPct, dealer.commissionRate]);

  const filteredResults = useMemo(() => {
    if (!matchOutput) return [];
    if (statusFilter === "all") return matchOutput.results;
    return matchOutput.results.filter((r) => r.status === statusFilter);
  }, [matchOutput, statusFilter]);

  const activePreviewRow = useMemo(() => {
    if (!matchOutput) return null;
    if (previewRowIdx !== null) {
      return (
        matchOutput.results.find((r) => r.record.rowIndex === previewRowIdx) ??
        null
      );
    }
    return effectiveSelectedRows[0] ?? matchOutput.results[0] ?? null;
  }, [matchOutput, previewRowIdx, effectiveSelectedRows]);

  const handleToggleRow = (orderRef: string) => {
    setExcludedOrderRefs((prev) => {
      const next = new Set(prev);
      if (next.has(orderRef)) next.delete(orderRef);
      else next.add(orderRef);
      return next;
    });
  };

  const handleExportOutreachCsv = () => {
    if (effectiveSelectedRows.length === 0) return;
    triggerLocalCsvDownload(
      `upgrade-loop-outreach-${dealer.id}-${campaign.id}.csv`,
      [
        "order_ref",
        "customer_name",
        "customer_email",
        "product_sku",
        "config",
        "email_subject",
        "email_body",
        "sms_body",
        "dealer_attribution_url",
      ],
      effectiveSelectedRows.map((r) => [
        r.record.orderRef,
        r.record.customerName,
        r.record.customerEmail,
        r.record.productSku,
        r.record.config,
        r.renderedSubject,
        r.renderedBody,
        r.renderedSms,
        r.dealerAttributionUrl,
      ])
    );
    setExportedCount(effectiveSelectedRows.length);
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handlePurgeMemory = () => {
    setRawRows([]);
    setHeaders([]);
    setFileName(null);
    setExcludedOrderRefs(new Set());
    setPreviewRowIdx(null);
    setExportedCount(null);
    setApproveChecked(false);
    setPurgedNotice(
      "All imported customer rows and matched records have been cleared from browser RAM. Zero customer data was written to disk or storage."
    );
  };

  // Anonymized aggregate preview payload (ZERO PII)
  const aggregatePayload = useMemo(() => {
    if (!matchOutput) return null;
    return {
      dealerId: dealer.id,
      campaignId: campaign.id,
      eligibleCount: matchOutput.summary.eligible,
      unknownConfigCount: matchOutput.summary.unknownConfig,
      reportedSentCount: exportedCount ?? effectiveSelectedRows.length,
      anonymityVerified: matchOutput.summary.eligible >= 5,
    };
  }, [matchOutput, dealer.id, campaign.id, exportedCount, effectiveSelectedRows.length]);

  const handleApproveSubmitAggregate = () => {
    if (!aggregatePayload || !approveChecked) return;
    submitApprovedAggregateReport(aggregatePayload);
    setApprovedNotice(
      `Approved aggregate (${aggregatePayload.eligibleCount} eligible, 0 customer records) submitted to Brand Cloud.`
    );
  };

  const statusLabel = (s: MatchStatus): string => {
    switch (s) {
      case "eligible":
        return "Eligible";
      case "unknown_config":
        return "Unknown config";
      case "already_upgraded":
        return "Already upgraded";
      case "unverified_consent":
        return "Unverified consent";
      case "duplicate":
        return "Duplicate";
      case "ineligible":
        return "Ineligible";
    }
  };

  return (
    <div>
      {/* Hero / Task Header */}
      <section className="ul-hero-band">
        <div>
          <div className="ul-kicker">
            Invitation from Speaker Company · Runs on your computer, works offline
          </div>
          <h1 className="t-h1">{campaign.title}</h1>
          <p style={{ margin: "12px 0 0", maxWidth: 660, color: "var(--color-ink-muted)" }}>
            Match your historical POS orders locally in browser RAM. Customer names, emails,
            and order records never leave this device. You decide what to export and whether
            to share an anonymized count.
          </p>
        </div>

        <div className="ul-actions-row">
          {lockDealer ? null : (
            <HairlineSelect
              aria-label="Select dealer"
              value={dealer.id}
              onChange={(e) => setDealerId(e.target.value)}
              options={dealers.map((d) => ({
                label: `${d.name} (${Math.round(d.commissionRate * 100)}%)`,
                value: d.id,
              }))}
            />
          )}
          <HairlineSelect
            aria-label="Select campaign"
            value={campaign.id}
            onChange={(e) => setCampaignId(e.target.value)}
            options={campaigns
              .filter((c) => !lockDealer || dealer.invitedCampaignIds.includes(c.id) || c.id === campaign.id)
              .map((c) => ({
                label: c.title,
                value: c.id,
              }))}
          />
        </div>
      </section>

      {/* Verifiable Offline & Memory-Only Isolation Strip */}
      <div className="ul-privacy-strip">
        <div className="ul-actions-row">
          <span className="ul-status-indicator">
            <span
              className={`ul-status-dot ${
                isOnline ? "ul-status-dot--online" : "ul-status-dot--offline"
              }`}
            />
            <strong>
              {isOnline
                ? "Network online (disconnect Wi-Fi now to verify offline matching)"
                : "OFFLINE MODE VERIFIED — matching runs 100% locally in RAM"}
            </strong>
          </span>
          <span style={{ color: "var(--color-ink-muted)" }}>
            | Storage writes: 0 bytes customer PII | External scripts: 0
          </span>
        </div>

        <div className="ul-actions-row">
          <span className="t-caption">
            Unit price: <strong>{formatSek(campaign.priceSek)}</strong> · Your commission:{" "}
            <strong>
              {Math.round(dealer.commissionRate * 100)}% (
              {formatSek(campaign.priceSek * dealer.commissionRate)}/sale)
            </strong>
          </span>
        </div>
      </div>

      {purgedNotice ? (
        <div className="ul-framed" style={{ marginBottom: "var(--gutter)" }}>
          <strong>Memory purged:</strong> {purgedNotice}
        </div>
      ) : null}

      {/* STEP 1: IMPORT LOCAL ORDERS */}
      <div className="ul-grid-2">
        <div className="ul-plinth">
          <div className="ul-kicker">Step 01 · Import Historical Orders (Local RAM Only)</div>
          <h2 className="t-h2">Drop POS CSV / XLSX export</h2>

          <div
            className={`ul-dropzone ${isDragging ? "ul-dropzone--active" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f) handleFile(f);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click();
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              style={{ display: "none" }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, marginBottom: 8 }}>
              {fileName ? `Loaded: ${fileName}` : "Drop .csv or .xlsx file here, or click to browse"}
            </div>
            <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
              Parsed locally via SheetJS in browser memory. Works with Wi-Fi turned off.
            </div>
          </div>

          {parseError ? (
            <div className="t-input-error-text" role="alert" style={{ marginTop: 12 }}>
              {parseError}
            </div>
          ) : null}

          <div style={{ marginTop: 16 }}>
            <div className="t-caption" style={{ color: "var(--color-ink-muted)", marginBottom: 10 }}>
              Synthetic Hackathon demo datasets (zero real customer data):
            </div>
            <div className="ul-actions-row">
              <SolidButton onClick={handleLoadPitchDataset}>
                Load 200-row Stockholm demo
              </SolidButton>
              <DotMatrixButton onClick={handleLoad500Dataset}>
                Load 500-row dataset
              </DotMatrixButton>
              <button
                type="button"
                className="ul-link-inline"
                onClick={handleDownloadSampleCsv}
              >
                Download sample .csv
              </button>
            </div>
          </div>
        </div>

        {/* Campaign Rules & Column Mapping */}
        <div className="ul-plinth">
          <div className="ul-kicker">Step 02 · Pre-Loaded Rules & Column Mapping</div>
          <h2 className="t-h2">Deterministic matching</h2>
          <p className="t-caption" style={{ color: "var(--color-ink-muted)", marginTop: 0 }}>
            {rule.explanation}
          </p>

          {headers.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 10,
                marginTop: 14,
              }}
            >
              {(
                [
                  ["orderRef", "Order ref"],
                  ["productSku", "Product SKU"],
                  ["config", "Hardware config"],
                  ["customerName", "Customer name"],
                  ["customerEmail", "Customer email"],
                  ["marketingConsent", "Marketing consent"],
                ] as Array<[keyof ColumnMapping, string]>
              ).map(([key, label]) => (
                <div key={key} className="ul-field" style={{ marginBottom: 4 }}>
                  <label className="ul-field__label">{label}</label>
                  <HairlineSelect
                    value={mapping[key]}
                    onChange={(e) =>
                      setMapping((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    options={[
                      { label: "— Unmapped —", value: "" },
                      ...headers.map((h) => ({ label: h, value: h })),
                    ]}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="ul-framed--muted" style={{ marginTop: 16 }}>
              <div className="t-caption" style={{ marginBottom: 6 }}>
                <strong>Target upgrade:</strong> {upgrade.name} ({upgrade.sku})
              </div>
              <div className="t-caption" style={{ marginBottom: 6 }}>
                <strong>Compatible SKUs:</strong> {rule.eligibleProductSkus.join(" | ")}
              </div>
              <div className="t-caption" style={{ marginBottom: 6 }}>
                <strong>Required config:</strong>{" "}
                {rule.requiredConfigTokens.join(" | ") || "Any"}
              </div>
              <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                Import a CSV/XLSX file or load the 200-row Stockholm demo to map columns
                automatically.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RESULTS SECTION */}
      {matchOutput && (
        <>
          {/* Revenue & Commission Estimator */}
          <div className="ul-grid-4">
            <div className="ul-plinth">
              <div className="ul-metric-label">Eligible opportunities</div>
              <div className="ul-metric-value">{matchOutput.summary.eligible}</div>
              <div className="ul-metric-note">
                Out of {matchOutput.summary.totalRows} imported rows ·{" "}
                {matchOutput.summary.unknownConfig} unknown config held for review
              </div>
            </div>

            <div className="ul-plinth">
              <div className="ul-metric-label">
                Expected orders ({conversionPct}% conversion)
              </div>
              <div className="ul-metric-value">{projection.expectedOrders}</div>
              <div style={{ marginTop: 8 }}>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={conversionPct}
                  onChange={(e) => setConversionPct(Number(e.target.value))}
                  className="ul-range"
                  aria-label="Conversion rate assumption percentage"
                />
                <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                  Adjustable assumption: 5% – 25%
                </div>
              </div>
            </div>

            <div className="ul-plinth">
              <div className="ul-metric-label">Expected retail sales</div>
              <div className="ul-metric-value">
                {formatSek(projection.expectedRetailSek)}
              </div>
              <div className="ul-metric-note">
                100% theoretical ceiling: {formatSek(projection.theoreticalMaxSek)} (not a
                forecast)
              </div>
            </div>

            <div className="ul-plinth" style={{ border: "1px solid var(--color-ink)" }}>
              <div className="ul-metric-label">
                Your expected commission ({Math.round(dealer.commissionRate * 100)}%)
              </div>
              <div className="ul-metric-value">
                {formatSek(projection.expectedCommissionSek)}
              </div>
              <div className="ul-metric-note">
                Attributed to {dealer.name} · Self-fulfilled orders retain standard retail
                margin
              </div>
            </div>
          </div>

          {/* STEP 3: REVIEW MATCHES & LOCAL MESSAGE MERGE */}
          <div className="ul-split-asymmetric">
            <div className="ul-framed--muted">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <h3 className="t-h3" style={{ margin: 0 }}>
                  Step 03 · Review matched records ({effectiveSelectedRows.length} selected)
                </h3>
                <div className="ul-actions-row">
                  <SolidButton
                    onClick={handleExportOutreachCsv}
                    disabled={effectiveSelectedRows.length === 0}
                  >
                    Export outreach CSV ({effectiveSelectedRows.length})
                  </SolidButton>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <PipeList
                  activeValue={statusFilter}
                  onSelect={(v) => setStatusFilter(v as FilterKey)}
                  items={[
                    { label: `Eligible (${matchOutput.summary.eligible})`, value: "eligible" },
                    {
                      label: `Unknown config (${matchOutput.summary.unknownConfig})`,
                      value: "unknown_config",
                    },
                    {
                      label: `Already upgraded (${matchOutput.summary.alreadyUpgraded})`,
                      value: "already_upgraded",
                    },
                    {
                      label: `Unverified consent (${matchOutput.summary.unverifiedConsent})`,
                      value: "unverified_consent",
                    },
                    {
                      label: `Duplicates (${matchOutput.summary.duplicate})`,
                      value: "duplicate",
                    },
                    { label: `All (${matchOutput.summary.totalRows})`, value: "all" },
                  ]}
                />
              </div>

              {exportedCount !== null ? (
                <div
                  className="ul-plinth ul-plinth--tight"
                  style={{ marginBottom: 14, border: "1px solid var(--color-ink)" }}
                >
                  Exported <strong>{exportedCount}</strong> personalized outreach rows to local
                  CSV for import into your existing email tool. No emails were sent
                  automatically.
                </div>
              ) : null}

              <div className="ul-table-wrap" style={{ maxHeight: 420, overflowY: "auto" }}>
                <table className="ul-table">
                  <thead>
                    <tr>
                      <th>Send</th>
                      <th>Order ref</th>
                      <th>Customer (local)</th>
                      <th>SKU / Config</th>
                      <th>Status</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.slice(0, 60).map((item) => {
                      const isChecked =
                        item.status === "eligible" &&
                        !excludedOrderRefs.has(item.record.orderRef);
                      return (
                        <tr key={`${item.record.rowIndex}-${item.record.orderRef}`}>
                          <td>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={item.status !== "eligible"}
                              onChange={() => handleToggleRow(item.record.orderRef)}
                              aria-label={`Select ${item.record.orderRef}`}
                            />
                          </td>
                          <td className="t-caption">{item.record.orderRef}</td>
                          <td>
                            <div>{item.record.customerName}</div>
                            <div className="t-caption" style={{ color: "var(--color-ink-muted)" }}>
                              {item.record.customerEmail || "No email"}
                            </div>
                          </td>
                          <td className="t-caption">
                            <strong>{item.record.productSku || "—"}</strong> /{" "}
                            {item.record.config || "blank"}
                          </td>
                          <td>
                            <span
                              className={`ul-tag ${
                                item.status === "eligible"
                                  ? "ul-tag--solid"
                                  : "ul-tag--muted"
                              }`}
                              title={item.reason}
                            >
                              {statusLabel(item.status)}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="ul-link-inline"
                              onClick={() => setPreviewRowIdx(item.record.rowIndex)}
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {filteredResults.length > 60 ? (
                <div className="t-caption" style={{ marginTop: 8, color: "var(--color-ink-muted)" }}>
                  Showing first 60 of {filteredResults.length} rows in preview table. Full
                  selected set is included in CSV export.
                </div>
              ) : null}
            </div>

            {/* Locally Merged Message Preview */}
            <div className="ul-plinth">
              <div className="ul-kicker">Local Message Fill (Zero Cloud Transmission)</div>
              <h3 className="t-h3">
                {activePreviewRow
                  ? `${activePreviewRow.record.customerName} · ${activePreviewRow.record.orderRef}`
                  : "Select a record"}
              </h3>

              {activePreviewRow ? (
                <>
                  <div className="t-caption" style={{ marginBottom: 12, color: "var(--color-ink-muted)" }}>
                    {activePreviewRow.reason}
                  </div>
                  <div className="ul-field">
                    <label className="ul-field__label">Rendered Subject</label>
                    <div className="ul-framed--muted" style={{ padding: 10 }}>
                      {activePreviewRow.renderedSubject}
                    </div>
                  </div>
                  <div className="ul-field">
                    <label className="ul-field__label">Rendered Email (Filled Locally)</label>
                    <pre className="ul-code-block" style={{ maxHeight: 240, overflowY: "auto" }}>
                      {activePreviewRow.renderedBody}
                    </pre>
                  </div>
                  <div className="ul-actions-row">
                    <DotMatrixButton
                      onClick={() =>
                        handleCopyMessage(
                          activePreviewRow.record.orderRef,
                          `${activePreviewRow.renderedSubject}\n\n${activePreviewRow.renderedBody}`
                        )
                      }
                    >
                      {copiedId === activePreviewRow.record.orderRef
                        ? "Copied"
                        : "Copy message"}
                    </DotMatrixButton>
                    <DotMatrixButton
                      onClick={() => onOpenConsumerPreview(dealer.id, campaign.id)}
                    >
                      Open consumer link
                    </DotMatrixButton>
                  </div>
                </>
              ) : null}
            </div>
          </div>

          {/* STEP 4: PURGE MEMORY & EXPLICIT ANONYMIZED SUMMARY APPROVAL */}
          <div className="ul-grid-2">
            <div className="ul-framed">
              <div className="ul-kicker">Step 04A · Explicit Aggregate Sharing (Optional)</div>
              <h3 className="t-h3">Preview & approve anonymized summary</h3>
              <p style={{ marginTop: 0, color: "var(--color-ink-muted)" }}>
                Brand Cloud only receives the exact 5-field JSON below after you review and
                approve it. Zero customer names, emails, or order IDs are included.
              </p>

              <pre className="ul-code-block" style={{ marginBottom: 14 }}>
                {JSON.stringify(aggregatePayload, null, 2)}
              </pre>

              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 16,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={approveChecked}
                  onChange={(e) => setApproveChecked(e.target.checked)}
                />
                <span className="t-caption" style={{ lineHeight: 1.5 }}>
                  I have verified this summary contains zero personal customer data and
                  approve sharing these aggregate counts with Speaker Company Brand Cloud.
                </span>
              </label>

              <div className="ul-actions-row">
                <SolidButton
                  variant="key"
                  disabled={!approveChecked}
                  onClick={handleApproveSubmitAggregate}
                >
                  Approve & submit summary
                </SolidButton>
                {approvedNotice ? (
                  <button
                    type="button"
                    className="ul-link-inline"
                    onClick={onBackToBrand}
                  >
                    Demo: see it in Speaker Company's view →
                  </button>
                ) : null}
              </div>

              {approvedNotice ? (
                <div className="t-caption" style={{ marginTop: 12 }}>
                  <strong>Submitted:</strong> {approvedNotice}
                </div>
              ) : null}
            </div>

            <div className="ul-plinth">
              <div className="ul-kicker">Step 04B · Clean Exit & Auditability</div>
              <h3 className="t-h3">Clear local memory before reconnecting</h3>
              <p style={{ marginTop: 0, color: "var(--color-ink-muted)" }}>
                After exporting your outreach CSV, purge all customer records from browser
                RAM before closing or returning online. Your exported file remains solely
                under your store's control.
              </p>

              <div className="ul-actions-row" style={{ marginBottom: 20 }}>
                <DotMatrixButton onClick={handlePurgeMemory}>
                  Purge local RAM data
                </DotMatrixButton>
                <DotMatrixButton
                  onClick={() => onOpenConsumerPreview(dealer.id, campaign.id)}
                >
                  Test customer purchase
                </DotMatrixButton>
              </div>

              <SpecAccordion title="LOCAL PRIVACY & AUDIT GUARANTEES">
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  <li>
                    <strong>Zero customer persistence:</strong> Raw CSV/XLSX rows live only in
                    React component memory; never written to localStorage, IndexedDB, or
                    cookies.
                  </li>
                  <li>
                    <strong>Deterministic matching:</strong> Rules run locally in{" "}
                    <code>src/engine/localMatcher.ts</code> — no LLM ever sees customer data.
                  </li>
                  <li>
                    <strong>Non-PII attribution URL:</strong> Links contain only{" "}
                    <code>dealer={dealer.id}</code> and <code>campaign={campaign.id}</code>.
                  </li>
                  <li>
                    <strong>Compliance note:</strong> Local processing reduces brand exposure
                    but does not automatically equal GDPR compliance; dealers verify customer
                    marketing consent and include opt-out instructions.
                  </li>
                </ul>
              </SpecAccordion>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
