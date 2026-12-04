import React, { useMemo, useState } from "react";
import { PipeList, SolidButton } from "../components/ui";
import { VAINU_BRAND, VAINU_SOURCE } from "../data/vainuDealers";
import {
  DEFAULT_THRESHOLDS,
  PLAYBOOKS,
  QUADRANT_ORDER,
  STANDARD_COMMISSION_RATE,
  type DealerQuadrant,
} from "../engine/dealerSegments";
import { formatSek } from "../engine/localMatcher";
import { useCloudStore } from "../store/cloudStore";
import type { AggregateReport, AttributedOrder, Campaign, Dealer } from "../types/domain";

/**
 * Brand Cloud · Dealer Network
 *
 * Brand-only planning view. Places every dealer on a revenue × growth quadrant using
 * Vainu company data (public, company-level). The quadrant decides who the brand
 * invites first and what support it puts in. Commission is the same for every
 * dealer, and dealers never see this page or their quadrant.
 */

type NetworkView = "stock" | "pros";

interface DealerNetworkViewProps {
  campaign: Campaign;
  campaignReports: AggregateReport[];
  campaignOrders: AttributedOrder[];
  onLaunchDealerLocal: (dealerId: string, campaignId: string) => void;
  onPreviewConsumer: (dealerId: string, campaignId: string) => void;
}

/* Chart geometry (SVG viewBox units) */
const VB_W = 760;
const VB_H = 460;
const M = { l: 46, r: 14, t: 8, b: 40 };

const RANGES: Record<NetworkView, { x: [number, number]; y: [number, number]; xt: number[]; yt: number[] }> = {
  stock: { x: [3, 1100], y: [-42, 78], xt: [5, 10, 30, 100, 300, 1000], yt: [-30, 0, 30, 60] },
  pros: { x: [14, 360], y: [-52, 192], xt: [15, 20, 30, 50, 100, 200, 300], yt: [-40, 0, 40, 80, 120, 160] },
};

/** Which side of the square each label sits on; points without an entry are unlabelled. */
const LABEL_SIDE: Record<string, "l" | "r" | "t" | "b"> = {
  "dlr-nordiska-galleriet": "l",
  "dlr-nk": "l",
  "dlr-scandinavian-photo": "b",
  "dlr-kasthall": "b",
  "dlr-hembiobutiken": "t",
  "dlr-miljogarden": "b",
  "dlr-ref-audio": "r",
  "brand-transparent": "b",
  "dlr-magasin-severin": "r",
  "dlr-fogelmarck": "t",
  "dlr-audio-concept": "r",
  "dlr-thimar-form": "l",
  "dlr-hifi-punkten": "l",
  "dlr-pause": "r",
  "dlr-dennis-brunby": "r",
  "pros-hifi-klubben": "l",
  "pros-ljudcenter": "r",
  "pros-digital-interior": "l",
  "pros-integration-design": "r",
  "pros-myc": "l",
  "pros-jle-audio": "r",
  "pros-davids": "r",
  "pros-jensen-englund": "r",
  "pros-best-sound": "r",
};

const pct = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(0)}%`;
const mkr = (v: number) =>
  `${v.toLocaleString("sv-SE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mkr`;
const channelLabel = (d: Pick<Dealer, "vainu">) =>
  d.vainu.channel === "design" ? "Design & interior" : "Hi-fi & tech";

interface ChartPoint {
  id: string;
  name: string;
  city: string;
  revenueMkr: number;
  growthPct: number;
  channel: "design" | "hifi";
  isBrand: boolean;
}

const QuadrantChart: React.FC<{
  view: NetworkView;
  points: ChartPoint[];
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ view, points, selectedId, onSelect }) => {
  const r = RANGES[view];
  const lx0 = Math.log(r.x[0]);
  const lx1 = Math.log(r.x[1]);
  const X = (v: number) => M.l + ((Math.log(v) - lx0) / (lx1 - lx0)) * (VB_W - M.l - M.r);
  const Y = (v: number) => M.t + ((r.y[1] - v) / (r.y[1] - r.y[0])) * (VB_H - M.t - M.b);
  const size = (rev: number) => 5 + Math.sqrt(rev) * 0.8;
  const top = Y(r.y[1]);
  const bot = Y(r.y[0]);
  const right = VB_W - M.r;
  const xs = X(DEFAULT_THRESHOLDS.revenueMkr);
  const ys = Y(DEFAULT_THRESHOLDS.growthPct);
  const sel = points.find((p) => p.id === selectedId);

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="dn-chart"
      role="img"
      aria-label="Quadrant chart of dealers by revenue and growth"
    >
      <rect x={xs} y={top} width={right - xs} height={ys - top} fill="var(--surface-mist)" />
      {r.xt.map((t) => (
        <g key={`x${t}`}>
          <line x1={X(t)} x2={X(t)} y1={top} y2={bot} stroke="var(--hairline)" />
          <text x={X(t)} y={VB_H - 22} textAnchor="middle" className="dn-tick">
            {t}
          </text>
        </g>
      ))}
      {r.yt.map((t) => (
        <g key={`y${t}`}>
          <line x1={M.l} x2={right} y1={Y(t)} y2={Y(t)} stroke="var(--hairline)" />
          <text x={M.l - 8} y={Y(t) + 3} textAnchor="end" className="dn-tick">
            {t > 0 ? "+" : ""}
            {t}%
          </text>
        </g>
      ))}
      <text x={right} y={VB_H - 4} textAnchor="end" className="dn-tick dn-tick--axis">
        Revenue, Mkr (log) →
      </text>
      <line x1={xs} x2={xs} y1={top} y2={bot} stroke="var(--ink)" strokeWidth={2} strokeDasharray="6 10" />
      <line x1={M.l} x2={right} y1={ys} y2={ys} stroke="var(--ink)" strokeWidth={2} strokeDasharray="6 10" />
      <text x={right - 10} y={top + 20} textAnchor="end" className="dn-ql">
        {PLAYBOOKS.partner.label}
      </text>
      <text x={M.l + 10} y={top + 20} className="dn-ql">
        {PLAYBOOKS.rising.label}
      </text>
      <text x={right - 10} y={bot - 10} textAnchor="end" className="dn-ql">
        {PLAYBOOKS.hold.label}
      </text>
      <text x={M.l + 10} y={bot - 10} className="dn-ql">
        {PLAYBOOKS.watch.label}
      </text>

      {[...points]
        .sort((a, b) => b.revenueMkr - a.revenueMkr)
        .map((p) => {
          const s = size(p.revenueMkr);
          const cx = X(p.revenueMkr);
          const cy = Y(p.growthPct);
          const side = LABEL_SIDE[p.id];
          const gap = s / 2 + 8;
          let lx = cx;
          let ly = cy + 4;
          let anchor: "start" | "end" | "middle" = "middle";
          if (side === "r") {
            lx = cx + gap;
            anchor = "start";
          } else if (side === "l") {
            lx = cx - gap;
            anchor = "end";
          } else if (side === "t") {
            ly = cy - s / 2 - 7;
          } else if (side === "b") {
            ly = cy + s / 2 + 14;
          }
          return (
            <g
              key={p.id}
              className="dn-pt"
              tabIndex={p.isBrand ? -1 : 0}
              role={p.isBrand ? undefined : "button"}
              aria-label={`${p.name}, ${p.city}, ${mkr(p.revenueMkr)}, ${pct(p.growthPct)}`}
              onClick={() => !p.isBrand && onSelect(p.id)}
              onMouseEnter={() => !p.isBrand && onSelect(p.id)}
              onKeyDown={(e) => {
                if (!p.isBrand && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelect(p.id);
                }
              }}
            >
              <rect
                x={cx - s / 2}
                y={cy - s / 2}
                width={s}
                height={s}
                fill={p.isBrand ? "none" : p.channel === "design" ? "var(--ink)" : "var(--surface)"}
                stroke={p.channel === "design" && !p.isBrand ? "none" : "var(--ink)"}
                strokeWidth={1.5}
                strokeDasharray={p.isBrand ? "3 2" : undefined}
              />
              <rect x={cx - 15} y={cy - 15} width={30} height={30} fill="transparent" />
              {side ? (
                <text
                  x={lx}
                  y={ly}
                  textAnchor={anchor}
                  className={`dn-lb${p.isBrand ? " dn-lb--brand" : ""}`}
                >
                  {p.name}
                </text>
              ) : null}
            </g>
          );
        })}

      {sel ? (
        (() => {
          const s = size(sel.revenueMkr) + 14;
          const a = X(sel.revenueMkr) - s / 2;
          const b = Y(sel.growthPct) - s / 2;
          const L = 8;
          return (
            <g fill="var(--ink)" pointerEvents="none">
              <rect x={a + s / 2 - L / 2} y={b - 1} width={L} height={2} />
              <rect x={a + s / 2 - L / 2} y={b + s - 1} width={L} height={2} />
              <rect x={a - 1} y={b + s / 2 - L / 2} width={2} height={L} />
              <rect x={a + s - 1} y={b + s / 2 - L / 2} width={2} height={L} />
            </g>
          );
        })()
      ) : null}
    </svg>
  );
};

export const DealerNetworkView: React.FC<DealerNetworkViewProps> = ({
  campaign,
  campaignReports,
  campaignOrders,
  onLaunchDealerLocal,
  onPreviewConsumer,
}) => {
  const { dealers, prospects, rollouts, launchTieredRollout } = useCloudStore();
  const [view, setView] = useState<NetworkView>("stock");
  const [selectedId, setSelectedId] = useState<string>("dlr-ref-audio");

  const list = view === "stock" ? dealers : prospects;
  const rollout = rollouts.find((r) => r.campaignId === campaign.id);

  const points: ChartPoint[] = useMemo(() => {
    const base = list.map((d) => ({
      id: d.id,
      name: d.name,
      city: d.city,
      revenueMkr: d.vainu.revenueMkr,
      growthPct: d.vainu.growthPct,
      channel: d.vainu.channel,
      isBrand: false,
    }));
    return view === "stock"
      ? [
          ...base,
          {
            id: VAINU_BRAND.id,
            name: VAINU_BRAND.name,
            city: VAINU_BRAND.city,
            revenueMkr: VAINU_BRAND.revenueMkr,
            growthPct: VAINU_BRAND.growthPct,
            channel: VAINU_BRAND.channel,
            isBrand: true,
          },
        ]
      : base;
  }, [list, view]);

  const selected = list.find((d) => d.id === selectedId) ?? list[0];

  const byQuadrant = useMemo(() => {
    const out: Record<DealerQuadrant, Dealer[]> = { partner: [], rising: [], hold: [], watch: [] };
    list.forEach((d) => out[d.quadrant].push(d));
    QUADRANT_ORDER.forEach((q) => out[q].sort((a, b) => b.vainu.growthPct - a.vainu.growthPct));
    return out;
  }, [list]);

  /** Per wave: stores, combined revenue, cost per attributed sale */
  const waves = useMemo(
    () =>
      ([1, 2, 3] as const).map((wave) => {
        const quads = QUADRANT_ORDER.filter((q) => PLAYBOOKS[q].wave === wave);
        const stores = dealers.filter((d) => quads.includes(d.quadrant));
        return { wave, quads, stores };
      }),
    [dealers]
  );

  const handleLaunch = () => {
    launchTieredRollout({
      campaignId: campaign.id,
      entries: dealers.map((d) => ({
        dealerId: d.id,
        quadrant: d.quadrant,
        wave: PLAYBOOKS[d.quadrant].wave,
        commissionRate: STANDARD_COMMISSION_RATE,
      })),
    });
  };

  const switchView = (v: NetworkView) => {
    setView(v);
    setSelectedId(v === "stock" ? "dlr-ref-audio" : "pros-hifi-klubben");
  };

  return (
    <div className="dn">
      {/* Heading */}
      <div className="dn-head">
        <div>
          <p className="dn-eyebrow">
            {view === "stock"
              ? `Dealer network | Sweden | ${dealers.length} stockists`
              : `Sweden | Hi-fi specialist retail | SNI 47430 | ${prospects.length} prospects`}
          </p>
          <h2 className="t-h2 dn-title">
            {view === "stock"
              ? "Your largest and fastest-growing Swedish stockists are design stores, not hi-fi shops."
              : "Twenty Swedish hi-fi specialists do not stock you yet. Two are large and growing."}
          </h2>
          <p className="dn-lede">
            {view === "stock"
              ? "Each store placed by revenue and growth from Vainu. The quadrant decides who we invite first and what support we put in. Every dealer earns the same commission, and dealers never see this view."
              : "Specialist audio stores that are not your showrooms yet, placed by revenue and growth. Chains and electronics franchises left out."}
          </p>
        </div>
        <PipeList
          activeValue={view}
          onSelect={(v) => switchView(v as NetworkView)}
          items={[
            { label: `Current stockists (${dealers.length})`, value: "stock" },
            { label: `New prospects (${prospects.length})`, value: "pros" },
          ]}
        />
      </div>

      {/* Chart + rollout panel */}
      <section className="dn-grid">
        <div className="dn-stage">
          <div className="dn-legend">
            {view === "stock" ? (
              <>
                <span>
                  <i className="dn-lg dn-lg--design" />
                  Design & interior
                </span>
                <span>
                  <i className="dn-lg dn-lg--hifi" />
                  Hi-fi & tech
                </span>
                <span>
                  <i className="dn-lg dn-lg--brand" />
                  The brand (example)
                </span>
              </>
            ) : (
              <span>
                <i className="dn-lg dn-lg--hifi" />
                Hi-fi & tech
              </span>
            )}
            <span className="dn-legend__size">Square size = revenue</span>
          </div>
          <QuadrantChart view={view} points={points} selectedId={selected.id} onSelect={setSelectedId} />
          <div className="dn-readout" aria-live="polite">
            <b>{selected.name}</b>
            <span>{selected.city}</span>
            <span>{channelLabel(selected)}</span>
            <span>{mkr(selected.vainu.revenueMkr)}</span>
            <span>{pct(selected.vainu.growthPct)} growth</span>
            <span>Margin {selected.vainu.marginPct.toFixed(1)}%</span>
            {selected.vainu.staff ? <span>{selected.vainu.staff} staff</span> : null}
            <span className="dn-readout__q">{PLAYBOOKS[selected.quadrant].label}</span>
            {selected.vainu.note ? <span className="dn-readout__note">{selected.vainu.note}</span> : null}
          </div>
        </div>

        <aside className="dn-panel">
          {view === "stock" ? (
            <>
              <p className="dn-eyebrow dn-eyebrow--on-ink">Rollout plan | brand only</p>
              <h3 className="dn-panel__title">{campaign.title}</h3>
              {waves.map(({ wave, quads, stores }) => (
                <div className="dn-wave" key={wave}>
                  <div className="dn-wave__head">
                    <span className="dn-wave__n">Wave {wave}</span>
                    <span className="dn-wave__q">{quads.map((q) => PLAYBOOKS[q].label).join(" + ")}</span>
                    <span className="dn-wave__count">{stores.length} stores</span>
                  </div>
                  {quads.map((q) => (
                    <div className="dn-wave__row" key={q}>
                      <span>{PLAYBOOKS[q].support}</span>
                    </div>
                  ))}
                </div>
              ))}
              <div className="dn-panel__sum">
                {rollout ? (
                  <p className="dn-panel__note">
                    Launched {new Date(rollout.launchedAt).toLocaleString("sv-SE")}. Wave 1 dealers
                    have their invitation; waves 2 and 3 follow. Demo: nothing was sent.
                  </p>
                ) : (
                  <p className="dn-panel__note">
                    Every dealer earns {Math.round(STANDARD_COMMISSION_RATE * 100)}% (
                    {formatSek(Math.round(campaign.priceSek * STANDARD_COMMISSION_RATE))}) per
                    attributed sale. Waves only set the order of invitations and the support.
                  </p>
                )}
                <SolidButton variant="key" fullWidth onClick={handleLaunch}>
                  {rollout ? "Relaunch tiered campaign" : "Launch tiered campaign"}
                </SolidButton>
              </div>
            </>
          ) : (
            <>
              <p className="dn-eyebrow dn-eyebrow--on-ink">Recruitment shortlist</p>
              <h3 className="dn-panel__title">Partner-sized and growing</h3>
              {[...byQuadrant.partner].sort((a, b) => b.vainu.revenueMkr - a.vainu.revenueMkr).map((d) => (
                <button
                  type="button"
                  className="dn-panel__dealer"
                  key={d.id}
                  onClick={() => setSelectedId(d.id)}
                >
                  <span className="dn-panel__dealer-n">{d.name}</span>
                  <span className="dn-panel__dealer-v">{mkr(d.vainu.revenueMkr)}</span>
                  <span className="dn-panel__dealer-c">
                    {d.city} | {pct(d.vainu.growthPct)} growth
                  </span>
                </button>
              ))}
              <p className="dn-panel__note dn-panel__note--top">
                The pitch to these stores: every turntable of ours you sell earns commission on
                its future upgrades too.
              </p>
            </>
          )}
        </aside>
      </section>

      {/* Quadrant playbooks */}
      <section className="dn-quads">
        {QUADRANT_ORDER.map((q) => {
          const pb = PLAYBOOKS[q];
          return (
            <div className="dn-q" key={q}>
              <p className="dn-q__meta">
                {view === "stock" ? `Wave ${pb.wave} | ${pb.meaning}` : pb.meaning}
              </p>
              <h4 className="dn-q__title">{pb.label}</h4>
              <p className="dn-q__text">{view === "stock" ? pb.support : pb.meaning}</p>
              {view === "stock" ? <p className="dn-q__angle">Template angle: {pb.messageAngle}</p> : null}
              <ul>
                {byQuadrant[q].length ? (
                  byQuadrant[q].map((d) => (
                    <li
                      key={d.id}
                      className={d.id === selected.id ? "is-on" : undefined}
                      onClick={() => setSelectedId(d.id)}
                    >
                      <span>{d.name}</span>
                      <span>{pct(d.vainu.growthPct)}</span>
                    </li>
                  ))
                ) : (
                  <li className="is-empty">None</li>
                )}
              </ul>
            </div>
          );
        })}
      </section>

      {/* Stockist table */}
      {view === "stock" ? (
        <section className="dn-table">
          <h3 className="t-h3" style={{ margin: "0 0 6px" }}>
            Stockists and campaign results
          </h3>
          <p className="dn-lede" style={{ marginTop: 0 }}>
            Eligible counts appear only after a dealer approves an anonymized summary. Stores that
            have not reported are Unknown, not zero. Report and order counts are simulated.
          </p>
          <div className="ul-table-wrap">
            <table className="ul-table">
              <thead>
                <tr>
                  <th>Dealer</th>
                  <th>City</th>
                  <th>Channel</th>
                  <th>Revenue</th>
                  <th>Growth</th>
                  <th>Brand plan</th>
                  <th>Wave</th>
                  <th>Commission</th>
                  <th>Approved eligible</th>
                  <th>Orders</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dealers.map((d) => {
                  const rep = campaignReports.find((r) => r.dealerId === d.id);
                  const orders = campaignOrders.filter((o) => o.dealerId === d.id).length;
                  const entry = rollout?.entries.find((e) => e.dealerId === d.id);
                  const pb = PLAYBOOKS[d.quadrant];
                  return (
                    <tr key={d.id} onClick={() => setSelectedId(d.id)}>
                      <td>
                        <strong>{d.name}</strong>
                      </td>
                      <td>{d.city}</td>
                      <td>{channelLabel(d)}</td>
                      <td className="dn-num">{mkr(d.vainu.revenueMkr)}</td>
                      <td className="dn-num">{pct(d.vainu.growthPct)}</td>
                      <td>{pb.label}</td>
                      <td className="dn-num">
                        {entry ? `Wave ${entry.wave}, invited` : `Wave ${pb.wave}, planned`}
                      </td>
                      <td className="dn-num">{Math.round(d.commissionRate * 100)}%</td>
                      <td>
                        {rep ? (
                          <span className="ul-tag ul-tag--solid">{rep.eligibleCount}</span>
                        ) : (
                          <span className="ul-tag ul-tag--muted">Unknown</span>
                        )}
                      </td>
                      <td className="dn-num">{orders}</td>
                      <td>
                        <div className="ul-actions-row">
                          <button
                            type="button"
                            className="ul-link-inline"
                            onClick={(e) => {
                              e.stopPropagation();
                              onLaunchDealerLocal(d.id, campaign.id);
                            }}
                          >
                            Local tool
                          </button>
                          <button
                            type="button"
                            className="ul-link-inline"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPreviewConsumer(d.id, campaign.id);
                            }}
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
        </section>
      ) : null}

      {/* Source and method */}
      <section className="dn-method">
        <p>
          <span className="dn-spec">Source</span>
          <br />
          {VAINU_SOURCE.label} Thresholds of {DEFAULT_THRESHOLDS.revenueMkr} Mkr and{" "}
          {DEFAULT_THRESHOLDS.growthPct}% growth, and the support per group, are assumptions to tune.
          Only public company-level figures are used; no dealer customer data.
        </p>
        <p>
          <span className="dn-spec">Method</span>
          <br />
          {view === "stock"
            ? "Example network: the public showroom list of a Stockholm premium speaker brand, read 3 Dec 2026, matched to companies in Vainu. Left out for lack of figures: Länna Möbler, Glashuset, Omformat, Tele-Hå, Level Light and two online shops. Revenue is the whole store's, not the brand's sales."
            : "Picked by hand from the top 100 Vainu results for SNI 47430 above 1 Mkr, minus stores already on the example showroom list."}
        </p>
      </section>
    </div>
  );
};
