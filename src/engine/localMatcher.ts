import type {
  Campaign,
  ColumnMapping,
  CompatibilityRule,
  Dealer,
  LocalOrderRecord,
  MatchedOrderResult,
  MatchSummaryCounts,
  Product,
  RawSpreadsheetRow,
} from "../types/domain";

/**
 * Upgrade Loop Local — Deterministic Offline Matching Engine
 *
 * SECURITY & PRIVACY GUARANTEES:
 * - Pure in-memory functions. Zero fetch/XHR/WebSocket calls.
 * - Zero writes to localStorage, sessionStorage, IndexedDB, or cookies.
 * - Deterministic compatibility evaluation (never delegates matching to an LLM).
 * - Attribution URLs carry only dealerId + campaignId — never customer PII.
 */

export async function parseSpreadsheetFile(
  file: File
): Promise<{ headers: string[]; rows: RawSpreadsheetRow[] }> {
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("The uploaded file does not contain any readable worksheets.");
  }
  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<RawSpreadsheetRow>(sheet, {
    defval: "",
    raw: false,
  });
  if (rows.length === 0) {
    throw new Error("The worksheet contains no order rows.");
  }
  const headers = Object.keys(rows[0]);
  return { headers, rows };
}

export function inferColumnMapping(headers: string[]): ColumnMapping {
  const find = (patterns: RegExp[]): string => {
    for (const p of patterns) {
      const hit = headers.find((h) => p.test(h.trim().toLowerCase()));
      if (hit) return hit;
    }
    return "";
  };

  return {
    orderRef: find([/order.*ref/, /order.*id/, /^order$/, /invoice/, /ref/]),
    productSku: find([/product.*sku/, /^sku$/, /item.*code/, /model/, /product/]),
    config: find([/config/, /cartridge/, /stylus/, /spec/, /variant/, /edition/]),
    purchaseDate: find([/purchase.*date/, /order.*date/, /^date$/, /sold/]),
    customerName: find([/customer.*name/, /full.*name/, /^name$/, /buyer/]),
    customerEmail: find([/email/, /e-mail/, /contact/]),
    marketingConsent: find([/consent/, /marketing/, /opt.*in/, /permission/, /eligible/]),
  };
}

function normalizeToken(val: unknown): string {
  return String(val ?? "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
}

function parseConsent(raw: string): "yes" | "no" | "unknown" {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return "unknown";
  if (["yes", "y", "true", "1", "opt-in", "opted-in", "granted"].includes(cleaned)) {
    return "yes";
  }
  if (["no", "n", "false", "0", "opt-out", "opted-out", "denied"].includes(cleaned)) {
    return "no";
  }
  return "unknown";
}

export function formatSek(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} SEK`;
}

export function buildDealerAttributionUrl(
  dealerId: string,
  campaignId: string,
  origin?: string
): string {
  const base =
    origin ||
    (typeof window !== "undefined" ? window.location.origin + window.location.pathname : "https://upgrade-loop.local/");
  const url = new URL(base);
  url.searchParams.set("view", "consumer");
  url.searchParams.set("dealer", dealerId);
  url.searchParams.set("campaign", campaignId);
  return url.toString();
}

function renderTemplateText(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => vars[key] ?? `{{${key}}}`);
}

export function runDeterministicMatch(params: {
  rawRows: RawSpreadsheetRow[];
  mapping: ColumnMapping;
  campaign: Campaign;
  rule: CompatibilityRule;
  dealer: Dealer;
  products: Product[];
}): { results: MatchedOrderResult[]; summary: MatchSummaryCounts } {
  const { rawRows, mapping, campaign, rule, dealer, products } = params;
  const seenOrderRefs = new Set<string>();
  const productBySku = new Map(
    products.map((p) => [normalizeToken(p.sku), p])
  );
  const eligibleSkuSet = new Set(rule.eligibleProductSkus.map(normalizeToken));
  const requiredTokens = rule.requiredConfigTokens.map(normalizeToken);
  const alreadyTokens = rule.alreadyUpgradedTokens.map(normalizeToken);

  const attributionUrl = buildDealerAttributionUrl(dealer.id, campaign.id);

  const summary: MatchSummaryCounts = {
    totalRows: rawRows.length,
    eligible: 0,
    unknownConfig: 0,
    alreadyUpgraded: 0,
    unverifiedConsent: 0,
    duplicate: 0,
    ineligible: 0,
  };

  const results: MatchedOrderResult[] = rawRows.map((raw, idx) => {
    const orderRef = String(raw[mapping.orderRef] ?? "").trim() || `ROW-${idx + 1}`;
    const productSku = String(raw[mapping.productSku] ?? "").trim();
    const config = String(raw[mapping.config] ?? "").trim();
    const purchaseDate = String(raw[mapping.purchaseDate] ?? "").trim();
    const customerName = String(raw[mapping.customerName] ?? "").trim() || "Customer";
    const customerEmail = String(raw[mapping.customerEmail] ?? "").trim();
    const marketingConsentRaw = String(raw[mapping.marketingConsent] ?? "").trim();
    const marketingEligible = parseConsent(marketingConsentRaw);

    const record: LocalOrderRecord = {
      rowIndex: idx + 1,
      orderRef,
      productSku,
      config,
      purchaseDate,
      customerName,
      customerEmail,
      marketingConsentRaw,
      marketingEligible,
    };

    const skuNorm = normalizeToken(productSku);
    const configNorm = normalizeToken(config);
    const refNorm = normalizeToken(orderRef);

    let status: MatchedOrderResult["status"] = "ineligible";
    let reason = "";

    if (refNorm && seenOrderRefs.has(refNorm)) {
      status = "duplicate";
      reason = `Duplicate order reference (${orderRef}) excluded from outreach and counts.`;
      summary.duplicate++;
    } else {
      if (refNorm) seenOrderRefs.add(refNorm);

      if (!eligibleSkuSet.has(skuNorm)) {
        status = "ineligible";
        reason = `SKU "${productSku || "blank"}" is outside this campaign's compatible product list (${rule.eligibleProductSkus.join(", ")}).`;
        summary.ineligible++;
      } else if (
        configNorm &&
        alreadyTokens.some((token) => configNorm.includes(token))
      ) {
        status = "already_upgraded";
        reason = `Configuration "${config}" indicates unit already has this upgrade or higher.`;
        summary.alreadyUpgraded++;
      } else if (
        requiredTokens.length > 0 &&
        (!configNorm || configNorm === "UNKNOWN" || configNorm === "N/A" || configNorm === "-")
      ) {
        status = "unknown_config";
        reason =
          "Hardware configuration is blank or unknown — held for manual dealer verification rather than assumed compatible.";
        summary.unknownConfig++;
      } else if (
        requiredTokens.length > 0 &&
        !requiredTokens.some((token) => configNorm.includes(token))
      ) {
        status = "ineligible";
        reason = `Configuration "${config}" does not match required tokens (${rule.requiredConfigTokens.join(", ")}).`;
        summary.ineligible++;
      } else if (marketingEligible !== "yes") {
        status = "unverified_consent";
        reason =
          marketingEligible === "no"
            ? "Customer opted out of marketing communications."
            : "Marketing eligibility could not be confirmed from POS export.";
        summary.unverifiedConsent++;
      } else {
        status = "eligible";
        reason = `Confirmed compatible: ${productSku} (${config || "standard"}) with verified outreach eligibility.`;
        summary.eligible++;
      }
    }

    const matchedProduct = productBySku.get(skuNorm);
    const vars: Record<string, string> = {
      customer_name: customerName,
      dealer_name: dealer.name,
      product_name: matchedProduct?.name ?? (productSku || "Speaker Company hardware"),
      product_sku: productSku || "N/A",
      config: config || "Standard",
      upgrade_price: formatSek(campaign.priceSek),
      upgrade_link: attributionUrl,
    };

    return {
      record,
      status,
      reason,
      selectedForOutreach: status === "eligible",
      renderedSubject: renderTemplateText(campaign.template.subject, vars),
      renderedBody: renderTemplateText(campaign.template.body, vars),
      renderedSms: renderTemplateText(campaign.template.smsBody, vars),
      dealerAttributionUrl: attributionUrl,
    };
  });

  return { results, summary };
}

export interface SalesProjection {
  eligibleCount: number;
  unitPriceSek: number;
  conversionRate: number;
  commissionRate: number;
  expectedOrders: number;
  expectedRetailSek: number;
  expectedCommissionSek: number;
  theoreticalMaxSek: number;
}

export function computeSalesProjection(
  eligibleCount: number,
  unitPriceSek: number,
  conversionRate: number,
  commissionRate: number
): SalesProjection {
  const expectedOrders = Number((eligibleCount * conversionRate).toFixed(1));
  const expectedRetailSek = Math.round(expectedOrders * unitPriceSek);
  const expectedCommissionSek = Math.round(expectedRetailSek * commissionRate);
  const theoreticalMaxSek = Math.round(eligibleCount * unitPriceSek);
  return {
    eligibleCount,
    unitPriceSek,
    conversionRate,
    commissionRate,
    expectedOrders,
    expectedRetailSek,
    expectedCommissionSek,
    theoreticalMaxSek,
  };
}

export function triggerLocalCsvDownload(
  filename: string,
  headers: string[],
  rows: string[][]
): void {
  const escape = (val: string) => {
    if (val.includes(",") || val.includes('"') || val.includes("\n")) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };
  const csv = [
    headers.map(escape).join(","),
    ...rows.map((r) => r.map(escape).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
