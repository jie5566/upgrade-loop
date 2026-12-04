import React, { useEffect, useState } from "react";
import { CloudProvider, useCloudStore } from "./store/cloudStore";
import { DEMO_DEALER_ID } from "./data/seedData";
import { BrandCloudView } from "./views/BrandCloudView";
import { ConsumerLandingView } from "./views/ConsumerLandingView";
import { DealerLocalView } from "./views/DealerLocalView";
import { DealerPortalView } from "./views/DealerPortalView";
import { EntryView } from "./views/EntryView";
import { BrandLoginView, type BrandUser } from "./views/BrandLoginView";
import { DealerLoginView, type DealerUser } from "./views/DealerLoginView";
import { StoreMark } from "./components/StoreMark";
import { brandFor, themeStyle } from "./data/dealerBrands";
import { BRAND } from "./config/brand";

/**
 * Two separate entrances, plus a consumer page reached only by link:
 * - entry:    demo sign-in (stands in for two real log-ins)
 * - brand:    Speaker Company's workspace (Brand Cloud)
 * - portal:   one store's home (its invitations, commission, results)
 * - dealer:   one store's campaign tool (local matching)
 * - consumer: upgrade page opened from a store's message
 */
type AppView = "entry" | "brand-login" | "brand" | "dealer-login" | "portal" | "dealer" | "consumer";
type Role = "none" | "brand" | "dealer" | "consumer";

const roleOf = (v: AppView): Role =>
  v === "brand"
    ? "brand"
    : v === "portal" || v === "dealer"
      ? "dealer"
      : v === "consumer"
        ? "consumer"
        : "none";

const DEFAULT_CAMPAIGN = "cmp-om5e-stylus20";

function readInitialRoute(): { view: AppView; dealerId: string; campaignId: string } {
  if (typeof window === "undefined") {
    return { view: "entry", dealerId: DEMO_DEALER_ID, campaignId: DEFAULT_CAMPAIGN };
  }
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("view");
  const views: AppView[] = ["entry", "brand-login", "brand", "dealer-login", "portal", "dealer", "consumer"];
  const view = views.includes(raw as AppView) ? (raw as AppView) : "entry";
  return {
    view,
    dealerId: params.get("dealer") || DEMO_DEALER_ID,
    campaignId: params.get("campaign") || DEFAULT_CAMPAIGN,
  };
}

const UpgradeLoopShell: React.FC = () => {
  const { dealers } = useCloudStore();
  const initial = readInitialRoute();
  const [view, setView] = useState<AppView>(initial.view);
  const [dealerId, setDealerId] = useState<string>(initial.dealerId);
  const [campaignId, setCampaignId] = useState<string>(initial.campaignId);
  // Simulated sessions (demo only, kept in memory)
  const [brandUser, setBrandUser] = useState<BrandUser | null>(null);
  const [dealerUser, setDealerUser] = useState<DealerUser | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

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

  const navigate = (next: AppView, nextDealer = dealerId, nextCampaign = campaignId) => {
    setView(next);
    setDealerId(nextDealer);
    setCampaignId(nextCampaign);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.search = "";
      if (next !== "entry") url.searchParams.set("view", next);
      if (next === "dealer-login" || next === "portal" || next === "dealer" || next === "consumer") {
        url.searchParams.set("dealer", nextDealer);
      }
      if (next === "dealer" || next === "consumer") {
        url.searchParams.set("campaign", nextCampaign);
      }
      try {
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Some sandboxed previews block history updates; state still drives the view
      }
      window.scrollTo(0, 0);
    }
  };

  const role = roleOf(view);
  const dealer = dealers.find((d) => d.id === dealerId) ?? dealers[0];
  const storeTheme = brandFor(dealer.id);

  const statusIndicator = (
    <span className="ul-status-indicator">
      <span className={`ul-status-dot ${isOnline ? "ul-status-dot--online" : "ul-status-dot--offline"}`} />
      {isOnline ? "Online" : "Offline (local ready)"}
    </span>
  );

  const switchRole = (
    <button type="button" className="ul-link-inline ul-switch" onClick={() => navigate("entry")}>
      Switch role
    </button>
  );

  return (
    <div className={`t-page ul-role-${role}`} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header: different per entrance */}
      {role === "brand" && (
        <header className="ul-header">
          <div className="ul-header__inner">
            <div className="ul-header__meta">
              <span>Brand Cloud</span>
              <span>|</span>
              <span>
                {brandUser ? `${brandUser.name}, ${brandUser.role}` : `${BRAND.name} team (demo)`}
              </span>
            </div>
            <button type="button" className="ul-wordmark" onClick={() => navigate("brand")}>
              {BRAND.wordmark}
            </button>
            <div className="ul-header__utilities">
              {statusIndicator}
              {switchRole}
            </div>
          </div>
        </header>
      )}

      {role === "dealer" && (
        <header
          className={`ul-header${storeTheme ? " ul-header--store" : ""}`}
          style={storeTheme ? themeStyle(storeTheme) : undefined}
        >
          <div className="ul-header__inner">
            <div className="ul-header__meta">
              <span>Dealer portal</span>
              <span>|</span>
              <span>
                {dealerUser && dealerUser.dealerId === dealer.id
                  ? `${dealerUser.name}, ${dealerUser.role}`
                  : `Upgrades from ${BRAND.name}`}
              </span>
            </div>
            <button type="button" className="ul-wordmark ul-wordmark--store" onClick={() => navigate("portal")}>
              {storeTheme ? <StoreMark theme={storeTheme} size={32} /> : null}
              <span>{storeTheme ? dealer.name : dealer.name.toUpperCase()}</span>
            </button>
            <div className="ul-header__utilities">
              {statusIndicator}
              {switchRole}
            </div>
          </div>
          <nav className="ul-nav-row" aria-label="Dealer portal">
            <button
              type="button"
              className={`ul-nav-link ${view === "portal" ? "ul-nav-link--active" : ""}`}
              onClick={() => navigate("portal")}
            >
              My campaigns
            </button>
            {view === "dealer" ? (
              <button type="button" className="ul-nav-link ul-nav-link--active">
                Find my customers
              </button>
            ) : null}
          </nav>
        </header>
      )}

      {role === "consumer" && (
        <header className="ul-header ul-header--consumer">
          <div className="ul-header__inner ul-header__inner--single">
            <span className="ul-wordmark ul-wordmark--static">{dealer.name.toUpperCase()}</span>
            <span className="ul-header__meta">Upgrade for your speaker</span>
          </div>
        </header>
      )}

      {role === "none" && view === "entry" && (
        <header className="ul-header">
          <div className="ul-header__inner ul-header__inner--single">
            <span className="ul-wordmark ul-wordmark--static">UPGRADE LOOP</span>
          </div>
        </header>
      )}

      <main
        className={`ul-main${view === "brand-login" || view === "dealer-login" ? " ul-main--bleed" : ""}`}
        style={{ flex: 1, width: "100%" }}
      >
        {view === "entry" && (
          <EntryView
            onEnterBrand={() => navigate("brand-login")}
            onEnterDealer={(id) => navigate("dealer-login", id)}
            onOpenSampleCustomerLink={() => navigate("consumer", DEMO_DEALER_ID, DEFAULT_CAMPAIGN)}
          />
        )}

        {view === "brand-login" && (
          <BrandLoginView
            onBack={() => navigate("entry")}
            onSignedIn={(u) => {
              setBrandUser(u);
              navigate("brand");
            }}
          />
        )}

        {view === "dealer-login" && (
          <DealerLoginView
            key={dealer.id}
            dealerId={dealer.id}
            onBack={() => navigate("entry")}
            onSignedIn={(u) => {
              setDealerUser(u);
              navigate("portal", u.dealerId);
            }}
          />
        )}

        {view === "brand" && (
          <BrandCloudView
            onLaunchDealerLocal={(dId, cId) => navigate("dealer", dId, cId)}
            onPreviewConsumer={(dId, cId) => navigate("consumer", dId, cId)}
          />
        )}

        {view === "portal" && (
          <DealerPortalView dealerId={dealer.id} onOpenCampaign={(cId) => navigate("dealer", dealer.id, cId)} />
        )}

        {view === "dealer" && (
          <DealerLocalView
            key={`${dealer.id}-${campaignId}`}
            initialDealerId={dealer.id}
            initialCampaignId={campaignId}
            lockDealer
            onOpenConsumerPreview={(dId, cId) => navigate("consumer", dId, cId)}
            onBackToBrand={() => navigate("brand")}
          />
        )}

        {view === "consumer" && (
          <ConsumerLandingView
            dealerId={dealer.id}
            campaignId={campaignId}
            onViewBrandSales={() => navigate("brand")}
            onBackToDealer={() => navigate("dealer", dealer.id, campaignId)}
          />
        )}
      </main>

      <footer className="ul-footer">
        <div className="ul-footer__inner">
          <div>
            <strong>Upgrade Loop</strong> — sold to brands, used free by their stores. Don&apos;t
            give dealers another tool to manage. Give them another opportunity to sell.
          </div>
          <div>
            Independent Sales Hackathon prototype | Store figures from Vainu, orders simulated | Not
            a real brand's service
            {role !== "none" ? (
              <>
                {" | "}
                <button type="button" className="ul-link-inline" onClick={() => navigate("entry")}>
                  Demo: switch role
                </button>
              </>
            ) : null}
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => (
  <CloudProvider>
    <UpgradeLoopShell />
  </CloudProvider>
);

export default App;
