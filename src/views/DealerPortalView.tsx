import React, { useMemo } from "react";
import { DashButton, SolidButton } from "../components/ui";
import { formatSek } from "../engine/localMatcher";
import { useCloudStore } from "../store/cloudStore";
import { brandFor, themeStyle } from "../data/dealerBrands";

/**
 * Dealer portal home: what ONE store sees.
 * Only its own invitations, its own commission and its own results.
 * No other stores, no quadrant or brand planning data.
 */
interface DealerPortalViewProps {
  dealerId: string;
  onOpenCampaign: (campaignId: string) => void;
}

export const DealerPortalView: React.FC<DealerPortalViewProps> = ({
  dealerId,
  onOpenCampaign,
}) => {
  const { dealers, campaigns, upgrades, aggregateReports, attributedOrders } = useCloudStore();
  const dealer = dealers.find((d) => d.id === dealerId) ?? dealers[0];

  const invited = useMemo(
    () => campaigns.filter((c) => dealer.invitedCampaignIds.includes(c.id) && c.status === "Active"),
    [campaigns, dealer]
  );

  const myOrders = attributedOrders.filter((o) => o.dealerId === dealer.id);
  const myCommission = myOrders.reduce((acc, o) => acc + o.commissionSek, 0);
  const mySales = myOrders.reduce((acc, o) => acc + o.amountSek, 0);
  const myReports = aggregateReports.filter((r) => r.dealerId === dealer.id);
  const theme = brandFor(dealer.id);

  return (
    <div>
      <section
        className={`ul-hero-band${theme ? " dp-hero--store" : ""}`}
        style={theme ? themeStyle(theme) : undefined}
      >
        <div>
          <div className="ul-kicker">Dealer portal | {dealer.city}</div>
          <h1 className="t-h1 dp-hero__title">Welcome, {dealer.name}</h1>
          {theme ? <p className="dp-hero__greet">{theme.greeting}</p> : null}
          <p style={{ margin: "12px 0 0", maxWidth: 640, color: "var(--color-ink-muted)" }}>
            Speaker Company has upgrades for turntables and speakers you have already sold. Find
            which of your customers qualify, contact them in your own name, and earn{" "}
            {Math.round(dealer.commissionRate * 100)}% on every upgrade they buy through your link.
          </p>
        </div>
      </section>

      <div className="ul-grid-3">
        <div className="ul-plinth">
          <div className="ul-metric-label">Open invitations</div>
          <div className="ul-metric-value">{invited.length}</div>
          <div className="ul-metric-note">Upgrade campaigns from Speaker Company</div>
        </div>
        <div className="ul-plinth">
          <div className="ul-metric-label">Your upgrade sales</div>
          <div className="ul-metric-value">{formatSek(mySales)}</div>
          <div className="ul-metric-note">{myOrders.length} orders attributed to your store</div>
        </div>
        <div className="ul-plinth">
          <div className="ul-metric-label">Your commission</div>
          <div className="ul-metric-value">{formatSek(myCommission)}</div>
          <div className="ul-metric-note">Paid by Speaker Company on attributed orders (simulated)</div>
        </div>
      </div>

      <h2 className="t-h3" style={{ margin: "40px 0 12px" }}>
        Invitations from Speaker Company
      </h2>
      {invited.length === 0 ? (
        <p style={{ color: "var(--color-ink-muted)" }}>No open invitations right now.</p>
      ) : (
        <div className="dp-list">
          {invited.map((c) => {
            const up = upgrades.find((u) => u.id === c.upgradeId);
            const report = myReports.find((r) => r.campaignId === c.id);
            const perSale = Math.round(c.priceSek * dealer.commissionRate);
            return (
              <article className="dp-card" key={c.id}>
                <div className="dp-card__main">
                  <p className="dn-eyebrow" style={{ marginBottom: 6 }}>
                    {up?.category ?? "Upgrade"} | ends {c.endDate}
                  </p>
                  <h3 className="dp-card__title">{c.title}</h3>
                  <p className="dp-card__text">{up?.shortBenefit}</p>
                  <p className="dp-card__meta">
                    Price {formatSek(c.priceSek)} | You earn {formatSek(perSale)} per sale |{" "}
                    {report
                      ? `You shared: ${report.eligibleCount} customers qualify`
                      : "Not started"}
                  </p>
                </div>
                <div className="dp-card__action">
                  {report ? (
                    <DashButton onClick={() => onOpenCampaign(c.id)}>Open again</DashButton>
                  ) : (
                    <SolidButton onClick={() => onOpenCampaign(c.id)}>Find my customers</SolidButton>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="dp-note">
        Your customer list never leaves this computer. Speaker Company only sees totals you choose to
        share, and orders that come through your link.
      </p>
    </div>
  );
};
