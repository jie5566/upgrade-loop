import type {
  AggregateReport,
  AttributedOrder,
  Campaign,
  CompatibilityRule,
  Dealer,
  Product,
  Upgrade,
} from "../types/domain";

/**
 * Simulated Transparent hardware catalog, upgrades, rules, and dealer network.
 * All figures, inventory counts, and campaign metrics are synthetic Hackathon demo data.
 */

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-tt-01",
    sku: "TT-01",
    name: "Transparent Turntable",
    category: "Turntable",
    basePriceSek: 13000,
    defaultConfig: "OM5E",
    finishes: ["White", "Black"],
    artwork: "turntable",
    summary:
      "Belt-driven modular aluminum and tempered glass turntable shipped with pre-mounted Ortofon OM5E cartridge.",
  },
  {
    id: "prod-ts-01",
    sku: "TS-01",
    name: "Transparent Speaker",
    category: "Speaker",
    basePriceSek: 12000,
    defaultConfig: "GEN1-BT",
    finishes: ["White", "Black"],
    artwork: "speaker-large",
    summary:
      "Iconic unibody aluminum acoustic frame with rear modular compartment for future wireless technologies.",
  },
  {
    id: "prod-sts-01",
    sku: "STS-01",
    name: "Small Transparent Speaker",
    category: "Speaker",
    basePriceSek: 6000,
    defaultConfig: "GEN1-BT",
    finishes: ["White", "Black", "Red"],
    artwork: "speaker-small",
    summary:
      "Compact modular aluminum speaker engineered for repairability and plug-in wireless upgrades.",
  },
  {
    id: "prod-ls-01",
    sku: "LS-01",
    name: "Light Speaker",
    category: "Audio Object",
    basePriceSek: 3800,
    defaultConfig: "STD-BATT-GEN1",
    finishes: ["Black"],
    artwork: "light-speaker",
    summary:
      "Portable borosilicate glass lantern speaker with replaceable battery assembly.",
  },
  {
    id: "prod-bs-01",
    sku: "BS-01",
    name: "Brutalist Speaker",
    category: "Speaker",
    basePriceSek: 40000,
    defaultConfig: "GEN2-WIFI",
    finishes: ["Aluminum"],
    artwork: "brutalist-speaker",
    summary:
      "Architectural 70% recycled aluminum acoustic monument with full modular electronics bay.",
  },
  {
    id: "prod-tt-02",
    sku: "TT-02",
    name: "Transparent Turntable — Studio Edition",
    category: "Turntable",
    basePriceSek: 15500,
    defaultConfig: "OM10",
    finishes: ["Black", "White"],
    artwork: "turntable-black",
    summary:
      "Extended studio edition turntable configured with Ortofon OM10 stylus and damped isolation platter.",
  },
];

export const SEED_UPGRADES: Upgrade[] = [
  {
    id: "upg-stylus-20",
    sku: "UPG-STYLUS20",
    name: "Ortofon Stylus 20",
    category: "Stylus",
    priceSek: 2000,
    stockCount: 148,
    artwork: "stylus-20",
    shortBenefit:
      "Nude Elliptical diamond tip slides directly onto your existing OM cartridge — sharper transient detail, lower groove wear, zero rewiring.",
    technicalSummary:
      "Direct drop-in replacement for Ortofon OM5E and OM10 bodies. Nude Elliptical diamond stylus (r/R 8/18 µm), recommended tracking force 1.5 g, 20–27,000 Hz response.",
    installationMinutes: 2,
    installationSteps: [
      "Lock the tonearm on the rest and power off your Transparent Turntable.",
      "Grip the existing OM5E stylus housing gently from the sides and slide it straight forward off the cartridge body.",
      "Align the new Ortofon Stylus 20 on the guide rail and push firmly until seated flush.",
      "Verify tracking force at 1.5 g and enjoy immediate acoustic clarity.",
    ],
  },
  {
    id: "upg-stylus-30",
    sku: "UPG-STYLUS30",
    name: "Ortofon Stylus 30",
    category: "Stylus",
    priceSek: 3600,
    stockCount: 42,
    artwork: "stylus-30",
    shortBenefit:
      "Nude Fine Line diamond profile for reference-grade vinyl retrieval across the full frequency spectrum.",
    technicalSummary:
      "Reference upgrade for OM-series cartridges. Nude Fine Line diamond tip (r/R 8/40 µm), ultra-low distortion in inner grooves.",
    installationMinutes: 2,
    installationSteps: [
      "Power down and lock the tonearm.",
      "Slide off the current OM stylus module horizontally.",
      "Slide the Stylus 30 module onto the cartridge body until flush.",
      "Re-check counterweight at 1.5 g.",
    ],
  },
  {
    id: "upg-wifi-airplay",
    sku: "UPG-WIFI-AP2",
    name: "Wi-Fi & AirPlay 2 Modular Bay Card",
    category: "Wireless Module",
    priceSek: 1600,
    stockCount: 210,
    artwork: "wifi-module",
    shortBenefit:
      "Add lossless multi-room Wi-Fi, AirPlay 2, and Spotify Connect inside your speaker's rear modular compartment.",
    technicalSummary:
      "Plug-and-play module for Transparent Speaker and Small Transparent Speaker rear bay. Powered via internal 5V USB tap; 3.5 mm short patch cable included.",
    installationMinutes: 5,
    installationSteps: [
      "Unscrew the two thumb screws on the rear modular compartment.",
      "Connect the internal 5V power lead and 3.5 mm line-in cable to the Wi-Fi Module.",
      "Seat the module inside the compartment and refit the rear cover.",
      "Pair in Apple Home or Spotify Connect within 60 seconds.",
    ],
  },
  {
    id: "upg-bt-53",
    sku: "UPG-BT53-AURA",
    name: "Bluetooth 5.3 + Auracast Module",
    category: "Wireless Module",
    priceSek: 1100,
    stockCount: 185,
    artwork: "bt-module",
    shortBenefit:
      "Upgrade Gen 1 speakers to low-latency Bluetooth 5.3 with wireless stereo pairing and Auracast broadcast.",
    technicalSummary:
      "Drop-in rear-bay replacement for Gen 1 Bluetooth receivers. Supports AAC, LC3, and True Wireless dual-speaker sync.",
    installationMinutes: 4,
    installationSteps: [
      "Open the rear module bay.",
      "Disconnect the Gen 1 Bluetooth unit and plug in the BT 5.3 module.",
      "Close the bay and hold pair for 3 seconds.",
    ],
  },
  {
    id: "upg-iso-feet",
    sku: "UPG-ISO-FEET",
    name: "Machined Acoustic Isolation Feet (Set of 4)",
    category: "Acoustic Accessory",
    priceSek: 1400,
    stockCount: 94,
    artwork: "isolation-feet",
    shortBenefit:
      "Decouple your turntable or speaker from shelf resonance using precision-milled aluminum and elastomer dampers.",
    technicalSummary:
      "Compatible with TT-01, TT-02, and TS-01 chassis threads. Reduces low-frequency cabinet feedback by up to 9 dB.",
    installationMinutes: 5,
    installationSteps: [
      "Place hardware face-up on a clean soft cloth.",
      "Unscrew standard rubber feet and thread in the machined isolation feet.",
      "Level the chassis on your listening surface.",
    ],
  },
  {
    id: "upg-batt-pack",
    sku: "UPG-LS-BATT2",
    name: "Light Speaker Replacement Battery Gen 2",
    category: "Power",
    priceSek: 650,
    stockCount: 160,
    artwork: "light-speaker",
    shortBenefit:
      "Restore 10+ hours of portable listening and extend Light Speaker service life by another 5 years.",
    technicalSummary:
      "High-cycle lithium cell pack with tool-free quick connector for Light Speaker (LS-01).",
    installationMinutes: 3,
    installationSteps: [
      "Remove the base plate screws on the underside of Light Speaker.",
      "Unclip the Gen 1 battery pack and snap in the Gen 2 cell.",
      "Re-secure the base plate and charge via USB-C.",
    ],
  },
];

export const SEED_RULES: CompatibilityRule[] = [
  {
    id: "rule-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    eligibleProductSkus: ["TT-01", "TT-02"],
    requiredConfigTokens: ["OM5E", "OM10"],
    alreadyUpgradedTokens: ["STYLUS20", "OM20", "STYLUS30", "OM30", "2M"],
    explanation:
      "Deterministic rule: Turntable SKU (TT-01 / TT-02) with factory OM5E or OM10 cartridge. Orders with blank/unknown cartridge config are flagged for manual dealer check.",
  },
  {
    id: "rule-om-stylus30",
    upgradeId: "upg-stylus-30",
    eligibleProductSkus: ["TT-01", "TT-02"],
    requiredConfigTokens: ["OM5E", "OM10", "OM20", "STYLUS20"],
    alreadyUpgradedTokens: ["STYLUS30", "OM30"],
    explanation:
      "Deterministic rule: Any OM-series turntable not yet fitted with Stylus 30.",
  },
  {
    id: "rule-gen1-wifi",
    upgradeId: "upg-wifi-airplay",
    eligibleProductSkus: ["TS-01", "STS-01"],
    requiredConfigTokens: ["GEN1-BT", "BT-ONLY", "STANDARD"],
    alreadyUpgradedTokens: ["WIFI", "AIRPLAY2", "GEN2-WIFI"],
    explanation:
      "Deterministic rule: Transparent Speaker / Small Transparent Speaker without Wi-Fi AirPlay 2 module installed.",
  },
  {
    id: "rule-gen1-bt53",
    upgradeId: "upg-bt-53",
    eligibleProductSkus: ["TS-01", "STS-01"],
    requiredConfigTokens: ["GEN1-BT", "BT-4.2"],
    alreadyUpgradedTokens: ["BT53", "AURACAST"],
    explanation:
      "Deterministic rule: Gen 1 Bluetooth speakers eligible for BT 5.3 + Auracast upgrade.",
  },
  {
    id: "rule-iso-feet",
    upgradeId: "upg-iso-feet",
    eligibleProductSkus: ["TT-01", "TT-02", "TS-01"],
    requiredConfigTokens: [],
    alreadyUpgradedTokens: ["ISO-FEET"],
    explanation:
      "Deterministic rule: Compatible with all Turntable and full-size Transparent Speaker units without isolation feet.",
  },
  {
    id: "rule-ls-battery",
    upgradeId: "upg-batt-pack",
    eligibleProductSkus: ["LS-01"],
    requiredConfigTokens: ["STD-BATT-GEN1"],
    alreadyUpgradedTokens: ["BATT-GEN2"],
    explanation:
      "Deterministic rule: Light Speaker units running Gen 1 battery pack.",
  },
];

export const SEED_DEALERS: Dealer[] = [
  {
    id: "dlr-hifi-sthlm",
    name: "Hifi Klubben Stockholm",
    city: "Stockholm",
    country: "Sweden",
    tier: "Flagship",
    commissionRate: 0.3,
    contactEmail: "sveavagen@hifiklubben.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-wifi-airplay2", "cmp-iso-feet"],
  },
  {
    id: "dlr-ref-audio",
    name: "Reference Audio",
    city: "Stockholm",
    country: "Sweden",
    tier: "Flagship",
    commissionRate: 0.3,
    contactEmail: "sales@referenceaudio.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-wifi-airplay2"],
  },
  {
    id: "dlr-ljudmakarn",
    name: "Ljudmakarn",
    city: "Stockholm",
    country: "Sweden",
    tier: "Authorized",
    commissionRate: 0.3,
    contactEmail: "hello@ljudmakarn.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-iso-feet"],
  },
  {
    id: "dlr-illums-cph",
    name: "Illums Bolighus",
    city: "Copenhagen",
    country: "Denmark",
    tier: "Concept Store",
    commissionRate: 0.28,
    contactEmail: "audio@illums.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-wifi-airplay2"],
  },
  {
    id: "dlr-oslo-hifi",
    name: "Oslo Hi-Fi Center",
    city: "Oslo",
    country: "Norway",
    tier: "Flagship",
    commissionRate: 0.3,
    contactEmail: "team@oslohifi.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20"],
  },
  {
    id: "dlr-helsinki-lab",
    name: "Helsinki Sound Lab",
    city: "Helsinki",
    country: "Finland",
    tier: "Authorized",
    commissionRate: 0.3,
    contactEmail: "studio@helsinkisound.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20"],
  },
  {
    id: "dlr-klangwerk-ber",
    name: "Klangwerk Berlin",
    city: "Berlin",
    country: "Germany",
    tier: "Flagship",
    commissionRate: 0.3,
    contactEmail: "beratung@klangwerk.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-wifi-airplay2"],
  },
  {
    id: "dlr-selfridges-lon",
    name: "Selfridges Audio Room",
    city: "London",
    country: "United Kingdom",
    tier: "Concept Store",
    commissionRate: 0.25,
    contactEmail: "tech@selfridges-audio.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20"],
  },
  {
    id: "dlr-conran-par",
    name: "The Conran Shop Paris",
    city: "Paris",
    country: "France",
    tier: "Concept Store",
    commissionRate: 0.28,
    contactEmail: "paris@conran.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20"],
  },
  {
    id: "dlr-zurich-studio",
    name: "Hifi Studio Zurich",
    city: "Zurich",
    country: "Switzerland",
    tier: "Authorized",
    commissionRate: 0.3,
    contactEmail: "contact@hifizurich.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20"],
  },
  {
    id: "dlr-amsterdam-bij",
    name: "Bijenkorf Sound Gallery",
    city: "Amsterdam",
    country: "Netherlands",
    tier: "Concept Store",
    commissionRate: 0.28,
    contactEmail: "audio@bijenkorf.demo",
    invitedCampaignIds: ["cmp-wifi-airplay2"],
  },
  {
    id: "dlr-antwerp-atelier",
    name: "Antwerp Audio Atelier",
    city: "Antwerp",
    country: "Belgium",
    tier: "Authorized",
    commissionRate: 0.3,
    contactEmail: "atelier@antwerpaudio.demo",
    invitedCampaignIds: ["cmp-om5e-stylus20", "cmp-iso-feet"],
  },
];

export const SEED_CAMPAIGNS: Campaign[] = [
  {
    id: "cmp-om5e-stylus20",
    title: "OM5E → Ortofon Stylus 20 Precision Upgrade",
    upgradeId: "upg-stylus-20",
    ruleId: "rule-om5e-stylus20",
    priceSek: 2000,
    commissionRate: 0.3,
    assumedConversionRate: 0.1,
    startDate: "2026-12-01",
    endDate: "2027-01-31",
    status: "Active",
    installNote:
      "2-minute slide-off / slide-on upgrade. No soldering, alignment protractor, or cartridge removal required.",
    template: {
      subject:
        "A 2-minute acoustic upgrade for your Transparent Turntable — from {{dealer_name}}",
      body: `Hi {{customer_name}},

Thank you for picking up your {{product_name}} with us at {{dealer_name}}.

Because Transparent designed the turntable around modular, long-lasting components, your pre-mounted Ortofon {{config}} cartridge accepts a direct drop-in upgrade to the Ortofon Stylus 20 (Nude Elliptical diamond tip) — no rewiring or re-alignment needed.

• Upgrade price: {{upgrade_price}}
• Install time: 2 minutes (slides directly onto your existing cartridge)
• Compatibility confirmed for your {{product_sku}} ({{config}})

Explore the installation guide and reserve yours through our partner link:
{{upgrade_link}}

Warm regards,
{{dealer_name}}

---
You received this message from {{dealer_name}} regarding your prior hardware purchase. Reply UNSUBSCRIBE at any time to opt out.`,
      smsBody:
        "{{dealer_name}}: Your Transparent Turntable ({{config}}) is eligible for the drop-in Ortofon Stylus 20 upgrade ({{upgrade_price}}). 2-min install, no tools: {{upgrade_link}}",
      generatedBy: "pre-generated",
      tone: "Scandinavian Minimalist",
      updatedAt: "2026-12-01T09:00:00Z",
    },
    isDemoSimulated: true,
  },
  {
    id: "cmp-wifi-airplay2",
    title: "Gen 1 Speaker → Wi-Fi & AirPlay 2 Modular Bay",
    upgradeId: "upg-wifi-airplay",
    ruleId: "rule-gen1-wifi",
    priceSek: 1600,
    commissionRate: 0.25,
    assumedConversionRate: 0.12,
    startDate: "2026-12-05",
    endDate: "2027-02-28",
    status: "Active",
    installNote:
      "5-minute rear compartment install using internal 5V tap. Keeps aluminum and glass enclosure unchanged.",
    template: {
      subject:
        "Add lossless AirPlay 2 to your {{product_name}} — {{dealer_name}}",
      body: `Hi {{customer_name}},

Your {{product_name}} was built to evolve rather than be replaced. The new Transparent Wi-Fi & AirPlay 2 Module slots directly into the rear modular bay, adding lossless multi-room streaming in under five minutes.

• Upgrade price: {{upgrade_price}}
• Direct fit for {{product_sku}}

View specs and order via {{dealer_name}}:
{{upgrade_link}}

Best,
{{dealer_name}}`,
      smsBody:
        "{{dealer_name}}: Upgrade your {{product_name}} with lossless Wi-Fi & AirPlay 2 ({{upgrade_price}}). Fits the rear modular bay: {{upgrade_link}}",
      generatedBy: "pre-generated",
      tone: "Scandinavian Minimalist",
      updatedAt: "2026-12-01T10:15:00Z",
    },
    isDemoSimulated: true,
  },
  {
    id: "cmp-iso-feet",
    title: "Machined Acoustic Isolation Feet — Winter Listening",
    upgradeId: "upg-iso-feet",
    ruleId: "rule-iso-feet",
    priceSek: 1400,
    commissionRate: 0.3,
    assumedConversionRate: 0.08,
    startDate: "2027-01-10",
    endDate: "2027-03-15",
    status: "Scheduled",
    installNote:
      "Direct M6 thread replacement for Turntable and Transparent Speaker chassis.",
    template: {
      subject:
        "Tighter bass & cleaner isolation for your {{product_name}} — {{dealer_name}}",
      body: `Hi {{customer_name}},

We now stock Transparent's Machined Acoustic Isolation Feet ({{upgrade_price}}), engineered specifically for your {{product_name}} to reduce shelf resonance.

Learn more and reserve through {{dealer_name}}:
{{upgrade_link}}

Best,
{{dealer_name}}`,
      smsBody:
        "{{dealer_name}}: Machined Isolation Feet for your {{product_name}} now in stock ({{upgrade_price}}): {{upgrade_link}}",
      generatedBy: "pre-generated",
      tone: "Audiophile Specialist",
      updatedAt: "2026-12-01T11:00:00Z",
    },
    isDemoSimulated: true,
  },
];

/**
 * Participating dealers' explicitly approved aggregate reports.
 * Note: Total eligible across the 5 participating dealers on cmp-om5e-stylus20 is 340
 * (matching Upgrade-Loop-2.0.md Section 7).
 * Hifi Klubben Stockholm (dlr-hifi-sthlm) is intentionally NOT yet submitted so
 * during the live demo we can run its 200-row CSV (42 eligible) and approve submission!
 */
export const SEED_AGGREGATE_REPORTS: AggregateReport[] = [
  {
    id: "agg-01",
    dealerId: "dlr-ref-audio",
    campaignId: "cmp-om5e-stylus20",
    eligibleCount: 78,
    unknownConfigCount: 11,
    reportedSentCount: 72,
    approvedAt: "2026-11-29T14:20:00Z",
    anonymityVerified: true,
  },
  {
    id: "agg-02",
    dealerId: "dlr-illums-cph",
    campaignId: "cmp-om5e-stylus20",
    eligibleCount: 92,
    unknownConfigCount: 16,
    reportedSentCount: 84,
    approvedAt: "2026-11-29T17:05:00Z",
    anonymityVerified: true,
  },
  {
    id: "agg-03",
    dealerId: "dlr-klangwerk-ber",
    campaignId: "cmp-om5e-stylus20",
    eligibleCount: 64,
    unknownConfigCount: 9,
    reportedSentCount: 60,
    approvedAt: "2026-11-30T10:45:00Z",
    anonymityVerified: true,
  },
  {
    id: "agg-04",
    dealerId: "dlr-oslo-hifi",
    campaignId: "cmp-om5e-stylus20",
    eligibleCount: 58,
    unknownConfigCount: 7,
    reportedSentCount: 51,
    approvedAt: "2026-11-30T16:10:00Z",
    anonymityVerified: true,
  },
  {
    id: "agg-05",
    dealerId: "dlr-zurich-studio",
    campaignId: "cmp-om5e-stylus20",
    eligibleCount: 48,
    unknownConfigCount: 6,
    reportedSentCount: 44,
    approvedAt: "2026-12-01T08:30:00Z",
    anonymityVerified: true,
  },
  {
    id: "agg-06",
    dealerId: "dlr-ref-audio",
    campaignId: "cmp-wifi-airplay2",
    eligibleCount: 54,
    unknownConfigCount: 8,
    reportedSentCount: 50,
    approvedAt: "2026-12-01T09:15:00Z",
    anonymityVerified: true,
  },
];

export const SEED_ATTRIBUTED_ORDERS: AttributedOrder[] = [
  {
    id: "ord-sim-101",
    orderNumber: "UL-2026-1041",
    dealerId: "dlr-ref-audio",
    campaignId: "cmp-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    amountSek: 2000,
    commissionSek: 600,
    fulfillmentChannel: "Dealer Webshop",
    status: "Confirmed",
    createdAt: "2026-11-30T11:12:00Z",
    dedupeKey: "seed-101",
  },
  {
    id: "ord-sim-102",
    orderNumber: "UL-2026-1042",
    dealerId: "dlr-ref-audio",
    campaignId: "cmp-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    amountSek: 2000,
    commissionSek: 600,
    fulfillmentChannel: "Brand Fulfilled (Dealer Attributed)",
    status: "Confirmed",
    createdAt: "2026-11-30T13:45:00Z",
    dedupeKey: "seed-102",
  },
  {
    id: "ord-sim-103",
    orderNumber: "UL-2026-1043",
    dealerId: "dlr-illums-cph",
    campaignId: "cmp-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    amountSek: 2000,
    commissionSek: 560,
    fulfillmentChannel: "Dealer Webshop",
    status: "Confirmed",
    createdAt: "2026-11-30T15:08:00Z",
    dedupeKey: "seed-103",
  },
  {
    id: "ord-sim-104",
    orderNumber: "UL-2026-1044",
    dealerId: "dlr-klangwerk-ber",
    campaignId: "cmp-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    amountSek: 2000,
    commissionSek: 600,
    fulfillmentChannel: "Brand Fulfilled (Dealer Attributed)",
    status: "Confirmed",
    createdAt: "2026-12-01T08:19:00Z",
    dedupeKey: "seed-104",
  },
  {
    id: "ord-sim-105",
    orderNumber: "UL-2026-1045",
    dealerId: "dlr-oslo-hifi",
    campaignId: "cmp-om5e-stylus20",
    upgradeId: "upg-stylus-20",
    amountSek: 2000,
    commissionSek: 600,
    fulfillmentChannel: "Dealer Webshop",
    status: "Confirmed",
    createdAt: "2026-12-01T10:02:00Z",
    dedupeKey: "seed-105",
  },
];
