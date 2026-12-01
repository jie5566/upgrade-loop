import React, { useState } from "react";

export interface SpecAccordionProps {
  /** Uppercase technical section label (e.g., "CONNECTIVITY", "MODULAR UPGRADES"). */
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

/**
 * Uppercase technical specification accordion with 4-corner micro-dots and + / − toggle.
 */
export const SpecAccordion: React.FC<SpecAccordionProps> = ({
  title,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="t-accordion grid-interactive">
      <span className="dot d-1" aria-hidden="true" />
      <span className="dot d-2" aria-hidden="true" />
      <span className="dot d-3" aria-hidden="true" />
      <span className="dot d-4" aria-hidden="true" />

      <button
        type="button"
        className="t-accordion__trigger"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{title}</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      {open ? <div className="t-accordion__body">{children}</div> : null}
    </div>
  );
};
