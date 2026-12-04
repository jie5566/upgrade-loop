import React, { useEffect, useState } from "react";
import { DashButton, SolidButton } from "../components/ui";
import { LoopMark } from "../components/StoreMark";
import { BRAND } from "../config/brand";

/**
 * Simulated sign-in for the brand team (Brand Cloud).
 * Three methods, no real accounts and no password fields.
 */

export interface BrandUser {
  name: string;
  role: string;
  email: string;
  method: "sso" | "email" | "passkey";
}

const DEMO_USER: Omit<BrandUser, "method"> = {
  name: "Anna Lind",
  role: "Channel manager, Nordics",
  email: `anna.lind@${BRAND.emailDomain}`,
};

type Method = BrandUser["method"];

const STEPS: Record<Method, string[]> = {
  sso: [
    `Redirecting to the ${BRAND.name} workspace`,
    `Identity confirmed: ${DEMO_USER.email}`,
    `Access granted: ${DEMO_USER.role}`,
  ],
  email: [`Sign-in link sent to ${DEMO_USER.email}`, "Link opened on this device", "Link verified and used once"],
  passkey: ["Waiting for this device", "Passkey confirmed with fingerprint", `Signed in as ${DEMO_USER.email}`],
};

const METHOD_LABEL: Record<Method, string> = {
  sso: "Company single sign-on",
  email: "Email sign-in link",
  passkey: "Passkey on this device",
};

export const BrandLoginView: React.FC<{ onSignedIn: (u: BrandUser) => void; onBack: () => void }> = ({
  onSignedIn,
  onBack,
}) => {
  const [method, setMethod] = useState<Method | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [done, setDone] = useState(0);

  const running = method !== null && (method !== "email" || emailSent);

  useEffect(() => {
    if (!running || !method) return;
    if (done >= STEPS[method].length) return;
    const t = window.setTimeout(() => setDone((d) => d + 1), 650);
    return () => window.clearTimeout(t);
  }, [running, method, done]);

  const finished = method !== null && done >= STEPS[method].length;

  const start = (m: Method) => {
    setMethod(m);
    setDone(m === "email" ? 0 : 0);
    setEmailSent(false);
  };

  return (
    <div className="lg">
      <aside className="lg-brand">
        <p className="dn-eyebrow dn-eyebrow--on-ink">Brand Cloud</p>
        <div className="lg-brand__word">{BRAND.wordmark}</div>
        <p className="lg-brand__desc">{BRAND.descriptor}</p>
        <p className="lg-brand__text">
          Plan upgrade campaigns, choose which stores to support first, and follow sales across
          your dealer network.
        </p>
        <ul className="lg-brand__list">
          <li>Access by role: channel, marketing, finance</li>
          <li>You see stores and totals, never their customers</li>
          <li>Sessions end after 12 hours</li>
        </ul>
        <div className="lg-brand__foot">
          <LoopMark color="#eeeeee" />
          <span>Upgrade Loop</span>
        </div>
      </aside>

      <section className="lg-form">
        <p className="dn-eyebrow">Sign in | Demo, no real account</p>
        <h1 className="lg-title">Sign in to Brand Cloud</h1>

        {method === null ? (
          <div className="lg-methods">
            <button type="button" className="lg-method" onClick={() => start("sso")}>
              <span className="lg-method__name">Continue with company single sign-on</span>
              <span className="lg-method__hint">Recommended. Uses your company work account.</span>
            </button>
            <button type="button" className="lg-method" onClick={() => start("email")}>
              <span className="lg-method__name">Email me a sign-in link</span>
              <span className="lg-method__hint">For partners and freelancers without a work account.</span>
            </button>
            <button type="button" className="lg-method" onClick={() => start("passkey")}>
              <span className="lg-method__name">Use a passkey</span>
              <span className="lg-method__hint">Fingerprint or face on a device you set up before.</span>
            </button>
          </div>
        ) : (
          <div className="lg-run">
            <p className="lg-run__method">{METHOD_LABEL[method]}</p>

            {method === "email" && !emailSent ? (
              <div className="lg-email">
                <label className="ds-field">
                  <span className="ds-field__label">Work email</span>
                  <span className="ds-field__row">
                    <input className="ds-field__input" value={DEMO_USER.email} readOnly />
                  </span>
                  <span className="ds-field__help">Demo address, nothing is sent</span>
                </label>
                <SolidButton onClick={() => setEmailSent(true)}>Send sign-in link</SolidButton>
              </div>
            ) : (
              <ol className="lg-steps">
                {STEPS[method].map((s, i) => (
                  <li key={s} className={i < done ? "is-done" : i === done ? "is-now" : ""}>
                    <span className="lg-steps__n">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            )}

            {finished ? (
              <div className="lg-done">
                <div>
                  <div className="lg-done__name">{DEMO_USER.name}</div>
                  <div className="lg-done__role">{DEMO_USER.role}</div>
                </div>
                <SolidButton onClick={() => onSignedIn({ ...DEMO_USER, method })}>
                  Open Brand Cloud
                </SolidButton>
              </div>
            ) : null}

            <button type="button" className="ul-link-inline lg-back" onClick={() => setMethod(null)}>
              Use another method
            </button>
          </div>
        )}

        <div className="lg-foot">
          <DashButton size="sm" onClick={onBack}>
            Back
          </DashButton>
        </div>
      </section>
    </div>
  );
};
