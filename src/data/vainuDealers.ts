/**
 * Vainu company data snapshot for the demo's Swedish dealer network.
 *
 * Source: Vainu (Nordic company data), queried 2026-12-03 via the Vainu MCP.
 * Revenue and growth come from each company's latest filed financial year.
 *
 * - STOCKISTS: example network, taken from the public showroom list of a real
 *   Stockholm premium speaker brand (read 2026-12-03),
 *   matched to companies in Vainu. Left out for lack of filed figures: Länna Möbler,
 *   Glashuset, Omformat, Tele-Hå, Level Light and two online shops.
 * - PROSPECTS: hi-fi specialists (SNI 47430, revenue above 1 Mkr) that are not on
 *   that showroom list. Picked by hand from the top 100 Vainu results;
 *   chains and electronics franchises left out.
 *
 * Only company-level figures are stored here. No personal data.
 */

export type DealerChannel = "design" | "hifi";

export interface VainuCompanySnapshot {
  /** Latest filed revenue, million SEK */
  revenueMkr: number;
  /** Revenue growth in the latest filed year, percent */
  growthPct: number;
  /** Operating margin, percent */
  marginPct: number;
  /** Employees, when reported */
  staff: number | null;
  /** Design & interior store, or hi-fi & tech shop */
  channel: DealerChannel;
  /** Caveat shown next to the figures, when needed */
  note?: string;
}

export interface VainuDealerRow extends VainuCompanySnapshot {
  id: string;
  name: string;
  city: string;
}

export const VAINU_SOURCE = {
  provider: "Vainu",
  queriedOn: "2026-12-03",
  label: "Vainu company data, queried 3 Dec 2026. Latest filed year.",
} as const;

/** The example brand itself, for reference on the chart (not a dealer). */
export const VAINU_BRAND: VainuDealerRow = {
  id: "brand-transparent",
  name: "The brand (example)",
  city: "Stockholm",
  revenueMkr: 29.2,
  growthPct: 14.44,
  marginPct: 1.98,
  staff: 5,
  channel: "design",
};

export const VAINU_STOCKISTS: VainuDealerRow[] = [
  { id: "dlr-nordiska-galleriet", name: "Nordiska Galleriet", city: "Stockholm", revenueMkr: 782.1, growthPct: 60.28, marginPct: -0.2, staff: 86, channel: "design" },
  { id: "dlr-nk", name: "NK", city: "Stockholm", revenueMkr: 538.5, growthPct: 20.33, marginPct: 7.25, staff: null, channel: "design", note: "Figure is the property company's revenue." },
  { id: "dlr-scandinavian-photo", name: "Scandinavian Photo", city: "Borås", revenueMkr: 492.9, growthPct: -0.85, marginPct: 3.2, staff: 27, channel: "hifi" },
  { id: "dlr-kasthall", name: "Kasthall", city: "Kinna", revenueMkr: 136.6, growthPct: -0.89, marginPct: -13.46, staff: 71, channel: "design", note: "Rug maker with its own showroom." },
  { id: "dlr-hembiobutiken", name: "Hembiobutiken", city: "Göteborg", revenueMkr: 101.5, growthPct: 7.66, marginPct: 4.11, staff: 18, channel: "hifi" },
  { id: "dlr-miljogarden", name: "Miljögården", city: "Lund", revenueMkr: 81.7, growthPct: 9.06, marginPct: 8.12, staff: 21, channel: "design" },
  { id: "dlr-ref-audio", name: "Reference Audio", city: "Stockholm", revenueMkr: 45.2, growthPct: 21.85, marginPct: 6.38, staff: 9, channel: "hifi" },
  { id: "dlr-magasin-severin", name: "Magasin Severin", city: "Kalmar", revenueMkr: 26.0, growthPct: 0.68, marginPct: 1.02, staff: 11, channel: "design" },
  { id: "dlr-fogelmarck", name: "Fogelmarck", city: "Stockholm", revenueMkr: 17.0, growthPct: 33.13, marginPct: 4.29, staff: 5, channel: "design" },
  { id: "dlr-audio-concept", name: "Audio Concept", city: "Stockholm", revenueMkr: 17.2, growthPct: -18.88, marginPct: 4.71, staff: 4, channel: "hifi" },
  { id: "dlr-thimar-form", name: "Thimar Form", city: "Karlstad", revenueMkr: 16.2, growthPct: 20.52, marginPct: 5.47, staff: 3, channel: "design" },
  { id: "dlr-hifi-punkten", name: "HiFi-Punkten", city: "Skövde", revenueMkr: 13.8, growthPct: 11.26, marginPct: 3.94, staff: 4, channel: "hifi" },
  { id: "dlr-pause", name: "Pause Ljud & Bild", city: "Stockholm", revenueMkr: 12.4, growthPct: -26.85, marginPct: -5.59, staff: 6, channel: "hifi" },
  { id: "dlr-dennis-brunby", name: "Dennis Brunby HiFi", city: "Kalmar", revenueMkr: 4.2, growthPct: 31.51, marginPct: 4.39, staff: 1, channel: "hifi" },
];

export const VAINU_PROSPECTS: VainuDealerRow[] = [
  { id: "pros-hifi-klubben", name: "Hi-Fi Klubben", city: "Göteborg", revenueMkr: 297.9, growthPct: 18.56, marginPct: 3.94, staff: 56, channel: "hifi" },
  { id: "pros-ljudcenter", name: "Ljudcenter", city: "Halmstad", revenueMkr: 53.7, growthPct: 23.4, marginPct: 1.44, staff: 38, channel: "hifi" },
  { id: "pros-digital-interior", name: "Digital Interiör", city: "Stockholm", revenueMkr: 23.9, growthPct: 154.61, marginPct: 15.38, staff: 3, channel: "hifi" },
  { id: "pros-integration-design", name: "Integration Design", city: "Danderyd", revenueMkr: 26.6, growthPct: 153.92, marginPct: 7.76, staff: 6, channel: "hifi" },
  { id: "pros-myc", name: "MYC (mychifi)", city: "Borlänge", revenueMkr: 22.8, growthPct: 138.53, marginPct: 2.84, staff: 1, channel: "hifi" },
  { id: "pros-jle-audio", name: "JLE Audio", city: "Huskvarna", revenueMkr: 19.6, growthPct: 48.03, marginPct: 26.72, staff: 3, channel: "hifi" },
  { id: "pros-av-expert", name: "Audio & Video Expert", city: "Jönköping", revenueMkr: 19.0, growthPct: 56.72, marginPct: 4.1, staff: 8, channel: "hifi" },
  { id: "pros-entusiastbutiken", name: "Entusiastbutiken Östermalm", city: "Stockholm", revenueMkr: 17.3, growthPct: 40.54, marginPct: 5.56, staff: 3, channel: "hifi" },
  { id: "pros-aa-video", name: "AA-Video", city: "Linköping", revenueMkr: 21.0, growthPct: 15.32, marginPct: 6.05, staff: 14, channel: "hifi" },
  { id: "pros-fremlab", name: "Fremlab", city: "Helsingborg", revenueMkr: 18.5, growthPct: 14.83, marginPct: 8.79, staff: 7, channel: "hifi" },
  { id: "pros-dala-ljud", name: "Dala Ljud & Vision", city: "Hedemora", revenueMkr: 23.4, growthPct: 11.0, marginPct: 12.7, staff: 6, channel: "hifi" },
  { id: "pros-high-fidelity-ci", name: "High Fidelity CI", city: "Spånga", revenueMkr: 20.6, growthPct: 10.62, marginPct: 14.08, staff: 5, channel: "hifi" },
  { id: "pros-davids", name: "DAVIDS Radio & TV", city: "Varberg", revenueMkr: 57.2, growthPct: -8.53, marginPct: 1.52, staff: 15, channel: "hifi" },
  { id: "pros-jensen-englund", name: "Jensen & Englund", city: "Kungsbacka", revenueMkr: 42.2, growthPct: -24.39, marginPct: -2.78, staff: 6, channel: "hifi" },
  { id: "pros-perfect-sense", name: "Perfect Sense Audio", city: "Bromma", revenueMkr: 24.9, growthPct: 0.28, marginPct: 14.43, staff: 1, channel: "hifi" },
  { id: "pros-elektronikhuset", name: "Elektronikhuset", city: "Mariestad", revenueMkr: 21.2, growthPct: 6.27, marginPct: 10.41, staff: 17, channel: "hifi" },
  { id: "pros-aros", name: "Aros Mediateknik", city: "Västerås", revenueMkr: 26.1, growthPct: -4.01, marginPct: 2.18, staff: 8, channel: "hifi" },
  { id: "pros-ha-ges", name: "Ha-Ges Radio TV", city: "Enskede", revenueMkr: 29.6, growthPct: -14.63, marginPct: 3.18, staff: 11, channel: "hifi" },
  { id: "pros-molnlycke", name: "Mölnlycke Radio & TV", city: "Mölnlycke", revenueMkr: 18.8, growthPct: -1.67, marginPct: 2.78, staff: 5, channel: "hifi" },
  { id: "pros-best-sound", name: "Best Sound", city: "Nacka", revenueMkr: 18.0, growthPct: -28.85, marginPct: 8.04, staff: 2, channel: "hifi" },
];
