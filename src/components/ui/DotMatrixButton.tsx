import React from "react";

export interface DotMatrixButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Label rendered centered inside the 10-dot perimeter (sentence case). */
  children: React.ReactNode;
  /** Enables the .grid-spin-25 clockwise perimeter glide on hover (default: true). */
  spinOnHover?: boolean;
}

/**
 * Transparent's signature 10-dot interactive button (.grid-interactive.btn.grid-spin-25).
 * Transparent fill, zero solid border, 5 top + 5 bottom 2px dots, clockwise hover glide.
 */
export const DotMatrixButton: React.FC<DotMatrixButtonProps> = ({
  children,
  spinOnHover = true,
  className = "",
  type = "button",
  ...rest
}) => {
  const classes = [
    "grid-interactive",
    "btn-dot-matrix",
    spinOnHover ? "grid-spin-25" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      <span className="dot d-1" aria-hidden="true" />
      <span className="dot d-t-1" aria-hidden="true" />
      <span className="dot d-t-2" aria-hidden="true" />
      <span className="dot d-t-3" aria-hidden="true" />
      <span className="dot d-2" aria-hidden="true" />
      <span>{children}</span>
      <span className="dot d-4" aria-hidden="true" />
      <span className="dot d-b-1" aria-hidden="true" />
      <span className="dot d-b-2" aria-hidden="true" />
      <span className="dot d-b-3" aria-hidden="true" />
      <span className="dot d-3" aria-hidden="true" />
    </button>
  );
};

export interface DotIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Minimalist line icon rendered inside the 32x32 4-corner dot frame. */
  children: React.ReactNode;
  /** Accessible label required for icon-only controls. */
  "aria-label": string;
  /** Uses .grid-spin corner rotation instead of outward 2px expand on hover. */
  spinOnHover?: boolean;
}

/**
 * Transparent's 32x32 4-corner micro-dot icon control (media pause/mute, close, etc.).
 */
export const DotIconButton: React.FC<DotIconButtonProps> = ({
  children,
  spinOnHover = false,
  className = "",
  type = "button",
  ...rest
}) => {
  const classes = [
    "grid-interactive",
    "btn-dot-icon",
    spinOnHover ? "grid-spin" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      <span className="dot d-1" aria-hidden="true" />
      <span className="dot d-2" aria-hidden="true" />
      {children}
      <span className="dot d-3" aria-hidden="true" />
      <span className="dot d-4" aria-hidden="true" />
    </button>
  );
};
