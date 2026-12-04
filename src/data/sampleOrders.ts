import type { RawSpreadsheetRow } from "../types/domain";

const FIRST_NAMES = [
  "Astrid",
  "Erik",
  "Freja",
  "Lukas",
  "Maja",
  "Nils",
  "Klara",
  "Oskar",
  "Sanna",
  "Henrik",
  "Linnea",
  "Johan",
  "Ebba",
  "Viktor",
  "Signe",
  "Anders",
  "Alma",
  "Filip",
  "Elsa",
  "Gustav",
];

const LAST_NAMES = [
  "Lindqvist",
  "Bergstrom",
  "Holm",
  "Soderberg",
  "Nystrom",
  "Ek",
  "Engstrom",
  "Forsberg",
  "Wallin",
  "Sandberg",
  "Ahlstrom",
  "Dahl",
  "Hedlund",
  "Kallstrom",
  "Sjoberg",
  "Viklund",
];

function syntheticPerson(index: number) {
  const first = FIRST_NAMES[index % FIRST_NAMES.length];
  const last = LAST_NAMES[Math.floor(index / FIRST_NAMES.length) % LAST_NAMES.length];
  const name = `${first} ${last}`;
  const email = `${first.toLowerCase()}.${last.toLowerCase()}.${100 + index}@example-synthetic.se`;
  return { name, email };
}

function syntheticDate(index: number): string {
  const year = 2024 + (index % 2);
  const month = String(((index * 3) % 12) + 1).padStart(2, "0");
  const day = String(((index * 7) % 27) + 1).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Generates the exact 200-row Pitch Dataset for Reference Audio (Stockholm):
 * - 42 Eligible (TT-01 / TT-02 with OM5E or OM10 + verified marketing consent)
 * - 14 Unknown config (TT-01 with blank/unknown cartridge field -> flagged for manual check)
 * - 12 Already upgraded (TT-01 with Stylus 20 / OM20 / Stylus 30)
 * - 10 Unverified marketing consent (TT-01 + OM5E but consent = No / Blank)
 * - 6 Duplicate order_ref rows
 * - 116 Other products (TS-01, STS-01, LS-01, BS-01 — ineligible for Stylus 20, eligible for Wi-Fi/other campaigns)
 * Total = 200 rows. Matches Upgrade-Loop-2.0.md Section 7 & 12 exactly!
 */
export function generateStockholmPitchDataset(): RawSpreadsheetRow[] {
  const rows: RawSpreadsheetRow[] = [];
  let cursor = 1;

  // 1. 42 Eligible turntable orders
  for (let i = 0; i < 42; i++) {
    const person = syntheticPerson(cursor);
    rows.push({
      order_ref: `HK-STHLM-${24000 + cursor}`,
      product_sku: i % 5 === 0 ? "TT-02" : "TT-01",
      config: i % 5 === 0 ? "OM10" : "OM5E",
      purchase_date: syntheticDate(cursor),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: "Yes",
    });
    cursor++;
  }

  // 2. 14 Unknown config turntable orders
  for (let i = 0; i < 14; i++) {
    const person = syntheticPerson(cursor);
    rows.push({
      order_ref: `HK-STHLM-${24000 + cursor}`,
      product_sku: "TT-01",
      config: i % 2 === 0 ? "" : "UNKNOWN",
      purchase_date: syntheticDate(cursor),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: "Yes",
    });
    cursor++;
  }

  // 3. 12 Already upgraded turntable orders
  for (let i = 0; i < 12; i++) {
    const person = syntheticPerson(cursor);
    rows.push({
      order_ref: `HK-STHLM-${24000 + cursor}`,
      product_sku: "TT-01",
      config: i % 3 === 0 ? "OM30" : "STYLUS20",
      purchase_date: syntheticDate(cursor),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: "Yes",
    });
    cursor++;
  }

  // 4. 10 Unverified / opted-out marketing consent
  for (let i = 0; i < 10; i++) {
    const person = syntheticPerson(cursor);
    rows.push({
      order_ref: `HK-STHLM-${24000 + cursor}`,
      product_sku: "TT-01",
      config: "OM5E",
      purchase_date: syntheticDate(cursor),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: i % 2 === 0 ? "No" : "",
    });
    cursor++;
  }

  // 5. 6 Duplicate order_ref rows (duplicates of first 6 eligible orders)
  for (let i = 0; i < 6; i++) {
    const orig = rows[i];
    rows.push({
      ...orig,
    });
    cursor++;
  }

  // 6. 116 Non-turntable speaker / audio object orders (so Wi-Fi campaign also matches!)
  const otherCombos: Array<{ sku: string; config: string }> = [
    { sku: "TS-01", config: "GEN1-BT" },
    { sku: "STS-01", config: "GEN1-BT" },
    { sku: "TS-01", config: "GEN2-WIFI" },
    { sku: "LS-01", config: "STD-BATT-GEN1" },
    { sku: "BS-01", config: "GEN2-WIFI" },
  ];
  for (let i = 0; i < 116; i++) {
    const person = syntheticPerson(cursor);
    const combo = otherCombos[i % otherCombos.length];
    rows.push({
      order_ref: `HK-STHLM-${24000 + cursor}`,
      product_sku: combo.sku,
      config: combo.config,
      purchase_date: syntheticDate(cursor),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: i % 9 === 0 ? "No" : "Yes",
    });
    cursor++;
  }

  return rows;
}

/**
 * Generates a larger 500-row multi-product POS export for stress testing.
 */
export function generateExtended500Dataset(): RawSpreadsheetRow[] {
  const base = generateStockholmPitchDataset();
  const extra: RawSpreadsheetRow[] = [];
  for (let i = 0; i < 300; i++) {
    const idx = 201 + i;
    const person = syntheticPerson(idx);
    const mod = i % 10;
    let sku = "TS-01";
    let config = "GEN1-BT";
    let consent = "Yes";

    if (mod === 0 || mod === 1) {
      sku = "TT-01";
      config = "OM5E";
    } else if (mod === 2) {
      sku = "TT-01";
      config = "";
    } else if (mod === 3) {
      sku = "TT-01";
      config = "STYLUS20";
    } else if (mod === 4) {
      sku = "STS-01";
      config = "GEN1-BT";
    } else if (mod === 5) {
      sku = "LS-01";
      config = "STD-BATT-GEN1";
    } else if (mod === 6) {
      sku = "TT-02";
      config = "OM10";
      consent = "No";
    } else {
      sku = "TS-01";
      config = "GEN2-WIFI";
    }

    extra.push({
      order_ref: `POS-EXT-${30000 + idx}`,
      product_sku: sku,
      config,
      purchase_date: syntheticDate(idx),
      customer_name: person.name,
      customer_email: person.email,
      marketing_consent: consent,
    });
  }
  return [...base, ...extra];
}

export function rowsToCsvString(rows: RawSpreadsheetRow[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const escape = (val: unknown) => {
    const s = String(val ?? "");
    if (s.includes(",") || s.includes('"') || s.includes("\n")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const lines = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(",")),
  ];
  return lines.join("\n");
}
