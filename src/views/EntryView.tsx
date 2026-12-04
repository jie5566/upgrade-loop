import React, { useState } from "react";
import { DashButton, HairlineSelect, SolidButton } from "../components/ui";
import { DEMO_DEALER_ID } from "../data/seedData";
import { DEALER_BRANDS, themeStyle } from "../data/dealerBrands";
import { StoreMark } from "../components/StoreMark";
import { useCloudStore } from "../store/cloudStore";
import { BRAND } from "../config/brand";

/**
 * Demo entry: stands in for two separate sign-ins.
 * - The brand team signs in to Brand Cloud.
 * - A store opens its dealer portal (in production: from the brand's invitation link,
 *   no account needed).
 * Consumers never come here; they open an upgrade page from their store's message.
 */
interface EntryViewProps {
  onEnterBrand: () => void;
  onEnterDealer: (dealerId: string) => void;
  onOpenSampleCustomerLink: () => void;
}

export const EntryView: React.FC<EntryViewProps> = ({
  onEnterBrand,
  onEnterDealer,
  onOpenSampleCustomerLink,
}) => {
  const { dealers } = useCloudStore();
  const branded = new Set(DEALER_BRANDS.map((b) => b.dealerId));
  const [dealerId, setDealerId] = useState(
    dealers.find((d) => !branded.has(d.id))?.id ?? DEMO_DEALER_ID
  );

  return (
    <div className="en">
      <p className="dn-eyebrow">Upgrade Loop | Demo sign-in</p>
      <h1 className="t-h1 en-title">Two doors into one sales loop</h1>
      <p className="dn-lede">
        The brand and its stores each get their own workspace. The brand plans and publishes
        upgrades; each store finds its own customers and keeps them.
      </p>

      <section className="en-grid">
        <div className="en-door">
          <p className="dn-eyebrow">For the brand team</p>
          <h2 className="en-door__title">{BRAND.name}</h2>
          <p className="en-door__desc">{BRAND.descriptor} | example brand</p>
          <p className="en-door__text">
            Publish upgrades and campaigns, decide which stores to support first, and follow
            sales and commission.
          </p>
          <ul className="en-door__list">
            <li>Brand Cloud: campaigns, dealer network, results</li>
            <li>Sees companies and totals, never customers</li>
            <li>The paying customer of Upgrade Loop</li>
          </ul>
          <div className="en-door__action">
            <SolidButton onClick={onEnterBrand}>Sign in to Brand Cloud</SolidButton>
          </div>
        </div>

        <div className="en-door">
          <p className="dn-eyebrow">For stores</p>
          <h2 className="en-door__title">Dealer portal</h2>
          <p className="en-door__text">
            See the upgrade campaigns the brand invited you to, find which of your customers
            qualify, and contact them in your own name.
          </p>
          <ul className="en-door__list">
            <li>Free, opened from the brand's invitation link</li>
            <li>Customer list stays on the store's computer</li>
            <li>Commission on every attributed upgrade</li>
          </ul>
          <div className="en-stores">
            {DEALER_BRANDS.map((b) => {
              const d = dealers.find((x) => x.id === b.dealerId);
              if (!d) return null;
              return (
                <button
                  type="button"
                  key={b.dealerId}
                  className="en-store"
                  style={themeStyle(b)}
                  onClick={() => onEnterDealer(b.dealerId)}
                >
                  <StoreMark theme={b} size={40} />
                  <span className="en-store__name">{d.name}</span>
                  <span className="en-store__tag">Own sign-in page</span>
                </button>
              );
            })}
          </div>
          <div className="en-door__action">
            <HairlineSelect
              aria-label="Other store"
              value={dealerId}
              onChange={(e) => setDealerId(e.target.value)}
              options={dealers
                .filter((d) => !branded.has(d.id))
                .map((d) => ({ label: `${d.name}, ${d.city}`, value: d.id }))}
            />
            <SolidButton onClick={() => onEnterDealer(dealerId)}>Open another store</SolidButton>
          </div>
        </div>
      </section>

      <div className="en-foot">
        <span>
          End customers have no sign-in. They open an upgrade page from their store's message.
        </span>
        <DashButton size="sm" onClick={onOpenSampleCustomerLink}>
          Sample customer link
        </DashButton>
      </div>
    </div>
  );
};
