import React, { useState } from "react";
import { DashButton } from "../components/ui";
import { LoopMark, StoreMark } from "../components/StoreMark";
import { brandFor, fallbackBrand, themeStyle } from "../data/dealerBrands";
import { useCloudStore } from "../store/cloudStore";

/**
 * Simulated, co-branded sign-in for one store.
 * Staff arrive from Speaker Company's invitation email, see their own store's look,
 * and confirm with a one-time code sent to the store's address. No passwords.
 */

export interface DealerUser {
  dealerId: string;
  name: string;
  role: string;
}

type Step = "invite" | "code" | "done";

export const DealerLoginView: React.FC<{
  dealerId: string;
  onSignedIn: (u: DealerUser) => void;
  onBack: () => void;
}> = ({ dealerId, onSignedIn, onBack }) => {
  const { dealers, campaigns, upgrades } = useCloudStore();
  const dealer = dealers.find((d) => d.id === dealerId) ?? dealers[0];
  const theme = brandFor(dealer.id) ?? fallbackBrand(dealer);
  const [step, setStep] = useState<Step>("invite");

  const campaign = campaigns.find((c) => dealer.invitedCampaignIds.includes(c.id)) ?? campaigns[0];
  const upgrade = upgrades.find((u) => u.id === campaign.upgradeId);
  const perSale = Math.round(campaign.priceSek * dealer.commissionRate);

  return (
    <div className="sl" style={themeStyle(theme)}>
      {/* Store side: the store's own look */}
      <aside className="sl-store">
        <div className="sl-store__top">
          <StoreMark theme={theme} size={64} />
          <span className="sl-store__demo">Demo mark, not the store's real logo</span>
        </div>
        <div className="sl-store__mid">
          <h1 className="sl-store__name">{dealer.name}</h1>
          <p className="sl-store__tag">{theme.tagline}</p>
          <p className="sl-store__greet">{theme.greeting}</p>
        </div>
        <div className="sl-store__bottom">
          <span>Speaker Company upgrade programme</span>
          <span className="sl-store__powered">
            <LoopMark color="currentColor" size={14} />
            Upgrade Loop
          </span>
        </div>
      </aside>

      {/* Sign-in steps */}
      <section className="sl-form">
        <ol className="sl-progress" aria-label="Sign-in steps">
          {(["invite", "code", "done"] as Step[]).map((s, i) => (
            <li
              key={s}
              className={
                s === step ? "is-now" : ["invite", "code", "done"].indexOf(step) > i ? "is-done" : ""
              }
            >
              {["Invitation", "Confirm store", "Signed in"][i]}
            </li>
          ))}
        </ol>

        {step === "invite" && (
          <div className="sl-step">
            <p className="dn-eyebrow">Invitation from Speaker Company</p>
            <h2 className="sl-title">{campaign.title}</h2>
            <p className="sl-text">
              {upgrade?.shortBenefit} Your store earns {perSale.toLocaleString("sv-SE")} SEK on
              every upgrade sold through your link.
            </p>
            <label className="ds-field">
              <span className="ds-field__label">Invitation code</span>
              <span className="ds-field__row">
                <input className="ds-field__input sl-code" value={theme.invitationCode} readOnly />
              </span>
              <span className="ds-field__help">Filled in from the invitation email</span>
            </label>
            <button type="button" className="sl-btn" onClick={() => setStep("code")}>
              Continue with invitation
            </button>
          </div>
        )}

        {step === "code" && (
          <div className="sl-step">
            <p className="dn-eyebrow">Confirm it is your store</p>
            <h2 className="sl-title">Enter the code we sent to {theme.storeEmail}</h2>
            <p className="sl-text">
              The code goes to the store address Speaker Company has on file, so only your team can open
              this portal.
            </p>
            <div className="sl-otp" aria-label="One-time code">
              {theme.oneTimeCode
                .replace(/\s/g, "")
                .split("")
                .map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
            </div>
            <p className="ds-field__help">Demo code, already filled in</p>
            <button type="button" className="sl-btn" onClick={() => setStep("done")}>
              Verify and sign in
            </button>
          </div>
        )}

        {step === "done" && (
          <div className="sl-step">
            <p className="dn-eyebrow">Signed in</p>
            <h2 className="sl-title">
              {theme.staffName}, {theme.staffRole.toLowerCase()}
            </h2>
            <p className="sl-text">You are signed in to the {dealer.name} portal.</p>
            <button
              type="button"
              className="sl-btn"
              onClick={() => onSignedIn({ dealerId: dealer.id, name: theme.staffName, role: theme.staffRole })}
            >
              Open my store portal
            </button>
          </div>
        )}

        <ul className="sl-trust">
          <li>
            <b>Verified store</b> {dealer.name}, {dealer.city}. Company record from Vainu.
          </li>
          <li>
            <b>Your customers stay yours</b> The customer list is matched on this computer and never
            uploaded.
          </li>
          <li>
            <b>Speaker Company sees totals only</b> And only the totals you choose to share.
          </li>
        </ul>

        <div className="lg-foot">
          <DashButton size="sm" onClick={onBack}>
            Back
          </DashButton>
        </div>
      </section>
    </div>
  );
};
