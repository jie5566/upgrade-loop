import React, { useEffect, useState } from "react";
import { CloudProvider } from "./store/cloudStore";
import { DEMO_DEALER_ID } from "./data/seedData";
import { BrandCloudView } from "./views/BrandCloudView";
import { ConsumerLandingView } from "./views/ConsumerLandingView";
import { DealerLocalView } from "./views/DealerLocalView";

type AppView = "brand" | "dealer" | "consumer";

function readInitialRoute(): {
  view: AppView;
  dealerId: string;
  campaignId: string;
} {
  if (typeof window === "undefined") {
    return {
      view: "brand",
      dealerId: DEMO_DEALER_ID,
      campaignId: "cmp-om5e-stylus20",
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get("view");
  const view: AppView =
    rawView === "dealer" || rawView === "consumer" || rawView === "brand"
      ? rawView
      : "brand";
  return {
    view,
    dealerId: params.get("dealer") || DEMO_DEALER_ID,
    campaignId: params.get("campaign") || "cmp-om5e-stylus20",
  };
}

const UpgradeLoopShell: React.FC = () => {
  const initial = readInitialRoute();
  const [view, setView] = useState<AppView>(initial.view);
  const [activeDealerId, setActiveDealerId] = useState<string>(initial.dealerId);
  const [activeCampaignId, setActiveCampaignId] = useState<string>(
    initial.campaignId
  );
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

  const navigate = (
    nextView: AppView,
    dealerId = activeDealerId,
    campaignId = activeCampaignId
  ) => {
    setView(nextView);
    setActiveDealerId(dealerId);
    setActiveCampaignId(campaignId);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("view", nextView);
      if (nextView === "brand") {
        url.searchParams.delete("dealer");
        url.searchParams.delete("campaign");
      } else {
        url.searchParams.set("dealer", dealerId);
        url.searchParams.set("campaign", campaignId);
      }
      window.history.replaceState({}, "", url.toString());
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="t-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Transparent Two-Tier Architectural Header */}
      <header className="ul-header">
        <div className="ul-header__inner">
          <div className="ul-header__meta">
            <span>Upgrade Loop 2.0</span>
            <span>|</span>
            <span>Stockholm Hackathon Concept</span>
          </div>

          <button
            type="button"
            className="ul-wordmark"
            onClick={() => navigate("brand")}
          >
            TRANSPARENT
          </button>

          <div className="ul-header__utilities">
            <span className="ul-status-indicator">
              <span
                className={`ul-status-dot ${
                  isOnline ? "ul-status-dot--online" : "ul-status-dot--offline"
                }`}
              />
              {isOnline ? "Online" : "Offline (Local Ready)"}
            </span>
          </div>
        </div>

        <nav className="ul-nav-row" aria-label="Upgrade Loop workspaces">
          <button
            type="button"
            className={`ul-nav-link ${view === "brand" ? "ul-nav-link--active" : ""}`}
            onClick={() => navigate("brand")}
          >
            Brand Cloud
          </button>
          <button
            type="button"
            className={`ul-nav-link ${view === "dealer" ? "ul-nav-link--active" : ""}`}
            onClick={() => navigate("dealer")}
          >
            Dealer Local
          </button>
          <button
            type="button"
            className={`ul-nav-link ${view === "consumer" ? "ul-nav-link--active" : ""}`}
            onClick={() => navigate("consumer")}
          >
            Consumer Landing
          </button>
        </nav>
      </header>

      <main className="ul-main" style={{ flex: 1, width: "100%" }}>
        {view === "brand" && (
          <BrandCloudView
            onLaunchDealerLocal={(dId, cId) => navigate("dealer", dId, cId)}
            onPreviewConsumer={(dId, cId) => navigate("consumer", dId, cId)}
          />
        )}

        {view === "dealer" && (
          <DealerLocalView
            initialDealerId={activeDealerId}
            initialCampaignId={activeCampaignId}
            onOpenConsumerPreview={(dId, cId) => navigate("consumer", dId, cId)}
            onBackToBrand={() => navigate("brand")}
          />
        )}

        {view === "consumer" && (
          <ConsumerLandingView
            dealerId={activeDealerId}
            campaignId={activeCampaignId}
            onViewBrandSales={() => navigate("brand")}
            onBackToDealer={() =>
              navigate("dealer", activeDealerId, activeCampaignId)
            }
          />
        )}
      </main>

      <footer className="ul-footer">
        <div className="ul-footer__inner">
          <div>
            <strong>Upgrade Loop 2.0</strong> — Privacy-first AI Sales Agent for Dealer
            Networks. Don&apos;t give dealers another tool to manage. Give them another
            opportunity to sell.
          </div>
          <div>
            Independent Sales Hackathon prototype · Simulated synthetic data only · Not an
            official Transparent storefront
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
